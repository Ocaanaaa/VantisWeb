import { createFileRoute } from "@tanstack/react-router";

type JsonLd = Record<string, any>;

function autorizado(request: Request): boolean {
  const esperado = process.env.ADMIN_TOKEN;
  return Boolean(esperado && request.headers.get("x-vantis-token") === esperado);
}

function textoPlano(value: unknown): string {
  return typeof value === "string" ? value.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim() : "";
}

function nombre(value: any): string {
  if (typeof value === "string") return value;
  if (value && typeof value === "object") return textoPlano(value.name);
  return "";
}

function recorrerJson(value: any, salida: JsonLd[] = []): JsonLd[] {
  if (!value || typeof value !== "object") return salida;
  if (Array.isArray(value)) { for (const item of value) recorrerJson(item, salida); return salida; }
  salida.push(value);
  if (value["@graph"]) recorrerJson(value["@graph"], salida);
  if (value.mainEntity) recorrerJson(value.mainEntity, salida);
  if (value.itemListElement) recorrerJson(value.itemListElement, salida);
  return salida;
}

function extraerMeta(html: string, key: string): string {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const patterns = [
    new RegExp(`<meta[^>]+(?:property|name)=["']${escaped}["'][^>]+content=["']([^"']*)["'][^>]*>`, "i"),
    new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+(?:property|name)=["']${escaped}["'][^>]*>`, "i"),
  ];
  for (const pattern of patterns) { const match = html.match(pattern); if (match) return textoPlano(match[1]); }
  return "";
}

function numero(value: any): string {
  if (value == null) return "";
  if (typeof value === "object") value = value.value ?? value.name;
  const match = String(value).match(/[\d.,]+/);
  return match?.[0]?.replace(/,/g, ".") ?? "";
}

function extraerDatos(html: string) {
  const bloques = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const nodos: JsonLd[] = [];
  for (const bloque of bloques) {
    try { recorrerJson(JSON.parse(bloque[1].replace(/&quot;/g, '"')), nodos); } catch { /* JSON-LD parcial o inválido */ }
  }
  const vehiculo = nodos.find((n) => /Vehicle|Car|Product/i.test(String(n["@type"]))) ?? nodos.find((n) => n.name || n.model) ?? {};
  const oferta = Array.isArray(vehiculo.offers) ? vehiculo.offers[0] : vehiculo.offers ?? {};
  const motor = vehiculo.vehicleEngine ?? {};
  const kilometraje = vehiculo.mileageFromOdometer ?? {};
  const marca = nombre(vehiculo.brand) || nombre(vehiculo.manufacturer);
  const modelo = textoPlano(vehiculo.name) || [marca, textoPlano(vehiculo.model)].filter(Boolean).join(" ");
  const descripcion = textoPlano(vehiculo.description) || extraerMeta(html, "description") || extraerMeta(html, "og:description");
  const titulo = extraerMeta(html, "og:title") || extraerMeta(html, "twitter:title") || extraerMeta(html, "title");
  const precio = numero(oferta.price ?? vehiculo.price);
  const moneda = textoPlano(oferta.priceCurrency ?? vehiculo.priceCurrency);
  const km = numero(kilometraje.value ?? vehiculo.mileage);
  const fecha = textoPlano(vehiculo.dateVehicleFirstRegistered ?? vehiculo.vehicleModelDate ?? vehiculo.productionDate);
  const anio = fecha.match(/(?:19|20)\d{2}/)?.[0] ?? "";
  const imagen = Array.isArray(vehiculo.image) ? vehiculo.image[0] : vehiculo.image;
  const campos = [
    ["Kilometraje", km ? `${km} km` : ""],
    ["Primera matriculación", fecha],
    ["Combustible", textoPlano(vehiculo.fuelType)],
    ["Transmisión", textoPlano(vehiculo.vehicleTransmission)],
    ["Cilindrada", numero(motor.engineDisplacement)],
    ["Color", textoPlano(vehiculo.color)],
    ["Puertas", numero(vehiculo.numberOfDoors)],
    ["Plazas", numero(vehiculo.numberOfSeats ?? vehiculo.seatingCapacity)],
  ] as const;
  const texto = [
    modelo || titulo,
    precio ? `Precio: ${precio} ${moneda}`.trim() : "",
    ...campos.flatMap(([label, value]) => value ? [`${label}: ${value}`] : []),
    descripcion,
  ].filter(Boolean).join("\n");
  return { texto, modelo: modelo || titulo, anio, km: km ? `${km} km` : "", precio: precio ? `${precio} ${moneda}`.trim() : "", descripcion, imagen: typeof imagen === "string" ? imagen : "", camposDetectados: campos.filter(([, value]) => Boolean(value)).map(([label, value]) => ({ label, value })) };
}

function dominioPermitido(host: string): boolean {
  const h = host.toLowerCase().replace(/^www\./, "");
  return h === "mobile.de" || h.endsWith(".mobile.de") || h === "autoscout24.com" || h.endsWith(".autoscout24.com") || h === "autoscout24.de" || h.endsWith(".autoscout24.de") || h === "autoscout24.es" || h.endsWith(".autoscout24.es") || h === "autoscout24.nl" || h.endsWith(".autoscout24.nl") || h === "autoscout24.be" || h.endsWith(".autoscout24.be");
}

async function descargar(urlInicial: string): Promise<{ html: string; url: string }> {
  let actual = new URL(urlInicial);
  for (let salto = 0; salto < 4; salto++) {
    if (actual.protocol !== "https:" || !dominioPermitido(actual.hostname) || actual.username || actual.password) {
      throw new Error("Solo se admiten enlaces HTTPS de Mobile.de y AutoScout24.");
    }
    const respuesta = await fetch(actual, {
      redirect: "manual",
      signal: AbortSignal.timeout(12000),
      headers: { "user-agent": "Mozilla/5.0 (compatible; VantisMotorsImporter/1.0)", "accept": "text/html,application/xhtml+xml" },
    });
    if ([301, 302, 303, 307, 308].includes(respuesta.status)) {
      const destino = respuesta.headers.get("location");
      if (!destino) throw new Error("El portal ha devuelto una redirección incompleta.");
      actual = new URL(destino, actual);
      continue;
    }
    if (!respuesta.ok) throw new Error(`El portal no ha permitido leer el anuncio (HTTP ${respuesta.status}).`);
    const tipo = respuesta.headers.get("content-type") ?? "";
    if (!tipo.includes("text/html")) throw new Error("El enlace no devuelve una página HTML de anuncio.");
    const html = await respuesta.text();
    if (html.length > 5_000_000) throw new Error("La página es demasiado grande para analizarla.");
    return { html, url: actual.toString() };
  }
  throw new Error("El anuncio redirige demasiadas veces.");
}

export const Route = createFileRoute("/api/importar-anuncio")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!autorizado(request)) return Response.json({ error: "No autorizado" }, { status: 401 });
        let body: { url?: string };
        try { body = await request.json(); } catch { return Response.json({ error: "Solicitud JSON no válida" }, { status: 400 }); }
        if (!body.url || body.url.length > 2048) return Response.json({ error: "Introduce un enlace válido." }, { status: 400 });
        try {
          const inicial = new URL(body.url);
          if (!dominioPermitido(inicial.hostname)) return Response.json({ error: "Por ahora solo se admiten Mobile.de y AutoScout24." }, { status: 400 });
          const { html, url } = await descargar(inicial.toString());
          const datos = extraerDatos(html);
          if (!datos.texto.trim()) return Response.json({ error: "El portal ha bloqueado la lectura o no ha facilitado datos estructurados. Puedes pegar el texto del anuncio en el campo inferior." }, { status: 422 });
          return Response.json({ ok: true, url, ...datos });
        } catch (error) {
          const mensaje = error instanceof Error ? error.message : "No se ha podido importar el anuncio.";
          return Response.json({ error: mensaje }, { status: 422 });
        }
      },
    },
  },
});
