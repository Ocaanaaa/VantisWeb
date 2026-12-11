import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { parsearAnuncio, generarSlug, type FichaExtraida } from "../lib/parsearAnuncio";
import { comprimirImagen, type FotoLista } from "../lib/comprimirImagen";
import { leerRespuesta } from "../lib/leerRespuesta";
import { generarDescripcion } from "../lib/descripcionAnuncio";
import { copy } from "../content";
import type { Unidad } from "../lib/unidades";

/** Las mismas etiquetas que ve el visitante en la ficha, no las claves internas. */
const ETIQUETAS = copy.available.detail.specLabels as Record<string, string>;

/**
 * Panel para publicar una unidad.
 *
 * El flujo es: pegas el enlace y el texto del anuncio que estás viendo, la
 * herramienta rellena la ficha, tú corriges lo que haga falta y publicas.
 *
 * La herramienta no entra en ningún portal: el texto lo aportas tú. Y las
 * fotos no se copian del anuncio -- son del vendedor. Se suben aparte o la
 * ficha sale con el marcador de foto pendiente.
 */
export const Route = createFileRoute("/interno/publicar")({
  head: () => ({
    meta: [
      { title: "Publicar unidad — Vantis Motors" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Publicar,
});

const VACIA = {
  id: "", modelo: "", anio: "", km: "", mercado: "", precio: "",
  resumen: "", equipamiento: "",
};

const kb = (n: number) => (n < 1048576 ? `${Math.round(n / 1024)} KB` : `${(n / 1048576).toFixed(1)} MB`);

function Publicar() {
  const [token, setToken] = useState("");
  const [url, setUrl] = useState("");
  const [texto, setTexto] = useState("");
  const [f, setF] = useState(VACIA);
  const [spec, setSpec] = useState<Record<string, string>>({});
  const [analisis, setAnalisis] = useState<FichaExtraida | null>(null);
  const [reservada, setReservada] = useState(false);
  const [estado, setEstado] = useState<{ tipo: "ok" | "error"; texto: string } | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [importando, setImportando] = useState(false);
  const [avisoImportacion, setAvisoImportacion] = useState<string | null>(null);

  // Fotos ya alojadas, en orden. La primera es la principal de la ficha.
  const [fotos, setFotos] = useState<string[]>([]);
  // Seleccionadas y comprimidas, pendientes de subir.
  const [pendientes, setPendientes] = useState<FotoLista[]>([]);
  const [subiendo, setSubiendo] = useState(false);
  const [avisoFoto, setAvisoFoto] = useState<string | null>(null);
  const [copiado, setCopiado] = useState(false);
  const [unidadesGuardadas, setUnidadesGuardadas] = useState<Array<Unidad & { publicada: boolean }>>([]);
  const [cargandoUnidades, setCargandoUnidades] = useState(false);
  const [errorUnidades, setErrorUnidades] = useState<string | null>(null);

  const cargarUnidades = async () => {
    if (!token.trim()) {
      setErrorUnidades("Introduce el token de acceso para consultar las unidades.");
      return;
    }
    setCargandoUnidades(true);
    setErrorUnidades(null);
    try {
      const res = await fetch("/api/unidades", {
        headers: { "x-vantis-token": token },
      });
      const datos = await leerRespuesta(res);
      if (!res.ok) {
        setErrorUnidades(datos.error ?? `No se han podido cargar las unidades (${res.status}).`);
        return;
      }
      setUnidadesGuardadas(datos.unidades ?? []);
    } catch (e) {
      setErrorUnidades(e instanceof Error ? e.message : "Fallo de red al cargar las unidades.");
    } finally {
      setCargandoUnidades(false);
    }
  };

  const retirarUnidad = async (u: Unidad & { publicada: boolean }) => {
    if (!u.publicada) return;
    const confirmado = window.confirm(`¿Retirar «${u.model}» de la web? Se conservará como borrador en el inventario.`);
    if (!confirmado) return;
    setCargandoUnidades(true);
    setErrorUnidades(null);
    try {
      const res = await fetch("/api/unidades", {
        method: "POST",
        headers: { "content-type": "application/json", "x-vantis-token": token },
        body: JSON.stringify({ unidad: u, publicada: false }),
      });
      const datos = await leerRespuesta(res);
      if (!res.ok) {
        setErrorUnidades(datos.error ?? `No se ha podido retirar la unidad (${res.status}).`);
        return;
      }
      setUnidadesGuardadas((prev) => prev.map((item) => item.id === u.id ? { ...item, publicada: false } : item));
    } catch (e) {
      setErrorUnidades(e instanceof Error ? e.message : "Fallo de red al retirar la unidad.");
    } finally {
      setCargandoUnidades(false);
    }
  };

  const retirarTodas = async () => {
    const publicadas = unidadesGuardadas.filter((u) => u.publicada);
    if (!publicadas.length) return;
    const confirmado = window.confirm(`Vas a retirar ${publicadas.length} vehículo(s) de la web. Se conservarán como borradores. ¿Continuar?`);
    if (!confirmado) return;
    setCargandoUnidades(true);
    setErrorUnidades(null);
    try {
      for (const unidad of publicadas) {
        const res = await fetch("/api/unidades", {
          method: "POST",
          headers: { "content-type": "application/json", "x-vantis-token": token },
          body: JSON.stringify({ unidad, publicada: false }),
        });
        const datos = await leerRespuesta(res);
        if (!res.ok) throw new Error(datos.error ?? `Error al retirar ${unidad.model} (${res.status})`);
      }
      setUnidadesGuardadas((prev) => prev.map((u) => ({ ...u, publicada: false })));
    } catch (e) {
      setErrorUnidades(e instanceof Error ? e.message : "No se han podido retirar todas las publicaciones.");
      await cargarUnidades();
    } finally {
      setCargandoUnidades(false);
    }
  };

  const editarUnidad = (u: Unidad & { publicada: boolean }) => {
    setF({
      id: u.id, modelo: u.model, anio: u.year, km: u.km, mercado: u.market,
      precio: u.price, resumen: u.summary, equipamiento: u.equipment.join("\n"),
    });
    setSpec(u.spec ?? {});
    setUrl(u.sourceUrl ?? "");
    setFotos(u.gallery?.length ? u.gallery : (u.image ? [u.image] : []));
    setReservada(u.reserved);
    setAnalisis(null);
    setPendientes((prev) => {
      prev.forEach((p) => URL.revokeObjectURL(p.vistaPrevia));
      return [];
    });
    setEstado({ tipo: "ok", texto: `Editando «${u.model}». Al guardar, se actualizará esta unidad.` });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const elegirFotos = async (lista: FileList | null) => {
    if (!lista?.length) return;
    setAvisoFoto(null);
    try {
      const listas = await Promise.all(Array.from(lista).map(comprimirImagen));
      setPendientes((prev) => [...prev, ...listas]);    } catch (e) {
      setAvisoFoto(e instanceof Error ? e.message : "No se han podido leer las imágenes");
    }
  };

  const subirFotos = async () => {
    if (!pendientes.length) return;
    setSubiendo(true);
    setAvisoFoto(null);
    const cuerpo = new FormData();
    cuerpo.set("referencia", f.id.trim() || f.modelo.trim() || "unidad");
    for (const p of pendientes) cuerpo.append("foto", p.archivo);
    try {
      const res = await fetch("/api/subir", {
        method: "POST",
        headers: { "x-vantis-token": token },
        body: cuerpo,
      });
      const datos = await leerRespuesta(res);
      if (!res.ok) {
        setAvisoFoto(datos.error ?? `Error ${res.status}`);
      } else {
        setFotos((prev) => [...prev, ...datos.urls]);
        for (const p of pendientes) URL.revokeObjectURL(p.vistaPrevia);
        setPendientes([]);
      }
    } catch (e) {
      setAvisoFoto(e instanceof Error ? e.message : "Fallo de red al subir");
    } finally {
      setSubiendo(false);
    }
  };

  const importarDesdeUrl = async () => {
    if (!url.trim() || !token.trim()) {
      setAvisoImportacion("Introduce el enlace del anuncio y el token de acceso.");
      return;
    }
    setImportando(true);
    setAvisoImportacion(null);
    try {
      const res = await fetch("/api/importar-anuncio", {
        method: "POST",
        headers: { "content-type": "application/json", "x-vantis-token": token },
        body: JSON.stringify({ url: url.trim() }),
      });
      const datos = await leerRespuesta(res);
      if (!res.ok) throw new Error(datos.error ?? `No se ha podido importar el anuncio (${res.status}).`);
      const textoImportado = String(datos.texto ?? "");
      const resultado = parsearAnuncio(textoImportado, String(datos.url ?? url));
      setTexto(textoImportado);
      setAnalisis(resultado);
      setF((prev) => ({
        ...prev,
        modelo: resultado.modelo || String(datos.modelo ?? prev.modelo),
        anio: resultado.anio || String(datos.anio ?? prev.anio),
        km: resultado.km || String(datos.km ?? prev.km),
        mercado: resultado.mercado || prev.mercado,
        precio: resultado.precio || String(datos.precio ?? prev.precio),
        resumen: String(datos.descripcion ?? prev.resumen),
        equipamiento: resultado.equipamiento.join("\\n") || prev.equipamiento,
      }));
      setSpec(resultado.spec);
      setAvisoImportacion("Datos importados. Revisa todos los campos: el portal puede omitir información o mostrar datos incompletos.");
    } catch (error) {
      setAvisoImportacion(error instanceof Error ? error.message : "No se ha podido importar el anuncio.");
    } finally {
      setImportando(false);
    }
  };

  const analizar = () => {
    const r = parsearAnuncio(texto, url);
    setAnalisis(r);
    setF((prev) => ({
      ...prev,
      modelo: r.modelo || prev.modelo,
      anio: r.anio || prev.anio,
      km: r.km || prev.km,
      mercado: r.mercado || prev.mercado,
      precio: r.precio || prev.precio,
      equipamiento: r.equipamiento.join("\n") || prev.equipamiento,
    }));
    setSpec(r.spec);
  };

  const slug = f.modelo && f.id ? generarSlug(f.modelo, f.id) : "";

  /**
   * Redacta el anuncio con lo que hay en el formulario ahora mismo.
   *
   * Se lee del formulario y no del análisis para que respete las correcciones
   * a mano: si has arreglado el modelo o el precio, el texto sale con lo
   * corregido.
   */
  const redactar = () => {
    const texto = generarDescripcion(
      {
        id: f.id.trim(),
        model: f.modelo.trim(),
        year: f.anio.trim(),
        km: f.km.trim(),
        market: f.mercado.trim(),
        price: f.precio.trim(),
        spec,
        equipment: f.equipamiento.split("\n").map((s) => s.trim()).filter(Boolean),
      },
      copy.anuncio,
      ETIQUETAS,
    );
    setF((prev) => ({ ...prev, resumen: texto }));
    setCopiado(false);
  };

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(f.resumen);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      setEstado({ tipo: "error", texto: "El navegador no ha dejado copiar. Selecciona el texto a mano." });
    }
  };

  const enviar = async (publicada: boolean) => {
    setEnviando(true);
    setEstado(null);
    const unidad: Unidad = {
      id: f.id.trim(),
      slug,
      model: f.modelo.trim(),
      year: f.anio.trim(),
      km: f.km.trim(),
      market: f.mercado.trim(),
      price: f.precio.trim(),
      reserved: reservada,
      image: fotos[0] ?? null,
      gallery: fotos,
      summary: f.resumen.trim(),
      spec,
      equipment: f.equipamiento.split("\n").map((s) => s.trim()).filter(Boolean),
      sourceUrl: url.trim() || null,
    };
    try {
      const res = await fetch("/api/unidades", {
        method: "POST",
        headers: { "content-type": "application/json", "x-vantis-token": token },
        body: JSON.stringify({ unidad, publicada }),
      });
      const datos = await leerRespuesta(res);
      if (!res.ok) setEstado({ tipo: "error", texto: datos.error ?? `Error ${res.status}` });
      else setEstado({ tipo: "ok", texto: publicada ? `Publicada en /unidades/${datos.slug}` : "Guardada como borrador" });
    } catch (e) {
      setEstado({ tipo: "error", texto: e instanceof Error ? e.message : "Fallo de red" });
    } finally {
      setEnviando(false);
    }
  };

  const listo = Boolean(f.id.trim() && f.modelo.trim() && token.trim());

  return (
    <main className="min-h-dvh bg-bone py-14">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-10">
        <p className="label">Uso interno</p>
        <h1 className="display mt-3 text-[9vw] leading-none md:text-[3.2vw]">Publicar unidad</h1>
        <p className="mt-5 max-w-[70ch] text-[15px] leading-[1.55] text-steel">
          Pega el enlace y el texto del anuncio que estés viendo. Se rellena la ficha, la revisas
          y publicas. <strong className="text-graphite">Las fotos del anuncio no se copian</strong>:
          son del vendedor. Sube las tuyas o déjalo con el marcador de foto pendiente.
        </p>

        <section className="mt-8 border border-steel/25 bg-white/30 p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="label">Inventario de la web</p>
              <p className="mt-2 text-sm text-steel">Consulta los coches publicados y los borradores. Puedes abrir cualquiera para editarlo.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {unidadesGuardadas.some((u) => u.publicada) ? (
                <button type="button" onClick={() => void retirarTodas()} disabled={cargandoUnidades}
                  className="border border-danger/50 px-4 py-3 font-mono text-[10px] uppercase tracking-label text-danger disabled:opacity-40">
                  Retirar todas las publicadas ({unidadesGuardadas.filter((u) => u.publicada).length})
                </button>
              ) : null}
              <button type="button" onClick={() => void cargarUnidades()} disabled={cargandoUnidades || !token.trim()}
                className="bg-graphite px-5 py-3 font-mono text-[10px] uppercase tracking-label text-bone disabled:opacity-40">
                {cargandoUnidades ? "Cargando…" : "Cargar unidades"}
              </button>
            </div>
          </div>
          {errorUnidades ? <p role="alert" className="mt-4 border-l-2 border-danger pl-3 font-mono text-[11px] text-danger">{errorUnidades}</p> : null}
          {unidadesGuardadas.length ? (
            <div className="mt-5 divide-y divide-steel/20">
              {unidadesGuardadas.map((u) => (
                <div key={u.id} className="flex flex-wrap items-center gap-4 py-4">
                  {u.image ? <img src={u.image} alt="" className="h-16 w-24 shrink-0 object-cover" /> : <div className="h-16 w-24 shrink-0 bg-steel/10" />}
                  <div className="min-w-0 flex-1">                    <p className="font-medium text-graphite">{u.model}</p>
                    <p className="mt-1 font-mono text-[10px] text-steel">{u.id} · {u.year || "Año sin indicar"} · {u.price || "Precio pendiente"}</p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-label text-steel">{u.publicada ? "Publicada" : "Borrador"}{u.reserved ? " · Reservada" : ""}</p>
                  </div>
                  <button type="button" onClick={() => editarUnidad(u)}
                    className="border border-graphite px-4 py-2.5 font-mono text-[10px] uppercase tracking-label text-graphite">
                    Editar
                  </button>
                  {u.publicada ? (
                    <button type="button" onClick={() => void retirarUnidad(u)} disabled={cargandoUnidades}
                      className="border border-danger/50 px-4 py-2.5 font-mono text-[10px] uppercase tracking-label text-danger disabled:opacity-40">
                      Retirar de la web
                    </button>
                  ) : null}
                </div>
              ))}
            </div>
          ) : unidadesGuardadas.length === 0 && !errorUnidades ? (
            <p className="mt-5 font-mono text-[11px] text-steel">Pulsa «Cargar unidades» para consultar el inventario guardado.</p>
          ) : null}
        </section>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* --- Entrada --- */}
          <section className="flex flex-col gap-5">
            <Campo etiqueta="Token de acceso" valor={token} onChange={setToken} tipo="password"
              ayuda="El valor de ADMIN_TOKEN configurado en Vercel." />
            <Campo etiqueta="Enlace del anuncio" valor={url} onChange={setUrl}
              ayuda="Enlace original de Mobile.de o AutoScout24. Se guarda como referencia interna." />

            <button type="button" onClick={() => void importarDesdeUrl()} disabled={importando || !url.trim() || !token.trim()}
              className="self-start border border-port-ink bg-port/30 px-6 py-3.5 font-mono text-[10px] uppercase tracking-label text-graphite disabled:opacity-40">
              {importando ? "Leyendo anuncio…" : "Importar datos desde enlace"}
            </button>
            {avisoImportacion ? (
              <p role="status" className="border-l-2 border-port pl-3 font-mono text-[11px] leading-[1.6] text-steel">{avisoImportacion}</p>
            ) : null}

            <label className="block">
              <span className="label mb-2 block">Texto del anuncio</span>
              <textarea
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                rows={12}
                placeholder={"Erstzulassung: 03/2023\nKilometerstand: 14.200 km\nLeistung: 221 kW (300 PS)\n…"}
                className="w-full resize-y border border-steel/30 bg-transparent px-4 py-3 font-mono text-[13px] leading-[1.5] text-graphite placeholder:text-steel/50 focus:border-graphite focus:outline-none"
              />
            </label>

            <button type="button" onClick={analizar} disabled={!texto.trim()}
              className="self-start bg-graphite px-6 py-3.5 font-mono text-[10px] uppercase tracking-label text-bone disabled:opacity-40">
              Analizar anuncio
            </button>

            {analisis ? (
              <div className="flex flex-col gap-3">
                {analisis.alertas.map((a) => (
                  <p key={a} className="border-l-2 border-danger bg-danger/5 py-2 pl-4 font-mono text-[11px] leading-[1.6] text-graphite">
                    {a}
                  </p>
                ))}
                {analisis.camposVacios.length ? (
                  <p className="border-l-2 border-port pl-4 font-mono text-[11px] leading-[1.6] text-steel">
                    No se han reconocido: {analisis.camposVacios.join(", ")}. Rellénalos a mano.
                  </p>
                ) : (
                  <p className="border-l-2 border-port pl-4 font-mono text-[11px] text-steel">
                    Todos los campos principales reconocidos.
                  </p>
                )}

                <p className="border-l-2 border-steel/40 pl-4 font-mono text-[11px] leading-[1.6] text-steel">
                  Anuncio en {analisis.idioma}.{" "}
                  {analisis.idioma === "español"
                    ? "No hace falta traducir nada."
                    : "La ficha y el equipamiento ya están traducidos."}
                </p>

                {analisis.sinTraducir.length ? (
                  <div className="border-l-2 border-port pl-4">
                    <p className="font-mono text-[11px] leading-[1.6] text-graphite">
                      Sin traducir, se han dejado tal cual —revísalos antes de publicar:
                    </p>
                    <ul className="mt-1.5 flex flex-col gap-1">
                      {analisis.sinTraducir.map((s) => (
                        <li key={s} className="font-mono text-[11px] text-steel">· {s}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            ) : null}
          </section>

          {/* --- Ficha --- */}
          <section className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-4">
              <Campo etiqueta="Referencia" valor={f.id} onChange={(v) => setF({ ...f, id: v })} ayuda="Ej. D-119" />
              <Campo etiqueta="Año" valor={f.anio} onChange={(v) => setF({ ...f, anio: v })} />
            </div>
            <Campo etiqueta="Modelo" valor={f.modelo} onChange={(v) => setF({ ...f, modelo: v })} />
            <div className="grid grid-cols-2 gap-4">
              <Campo etiqueta="Kilometraje" valor={f.km} onChange={(v) => setF({ ...f, km: v })} />
              <Campo etiqueta="Mercado" valor={f.mercado} onChange={(v) => setF({ ...f, mercado: v })} />
            </div>
            <Campo etiqueta="Precio puesto en España" valor={f.precio} onChange={(v) => setF({ ...f, precio: v })} />

            <div>
              {/* El contador va fuera del <label>, así que el textarea lleva
                  id y htmlFor propios: si no, se queda sin etiqueta asociada. */}
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-3">
                <label htmlFor="resumen" className="label">Descripción del anuncio</label>
                <span className="font-mono text-[10px] text-steel">
                  {f.resumen.length} caracteres
                </span>
              </div>
              <textarea id="resumen" value={f.resumen} onChange={(e) => setF({ ...f, resumen: e.target.value })} rows={12}
                placeholder="Dale a «Redactar anuncio» y sale escrito con la ficha de arriba. Se puede editar."
                className="w-full resize-y border border-steel/30 bg-transparent px-4 py-3 font-mono text-[12px] leading-[1.6] text-graphite placeholder:text-steel/50 focus:border-graphite focus:outline-none" />
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <button type="button" onClick={redactar} disabled={!f.modelo.trim()}
                  className="bg-port px-5 py-2.5 font-mono text-[10px] uppercase tracking-label text-graphite disabled:opacity-40">
                  Redactar anuncio
                </button>
                <button type="button" onClick={copiar} disabled={!f.resumen.trim()}
                  className="border border-graphite px-5 py-2.5 font-mono text-[10px] uppercase tracking-label text-graphite disabled:opacity-40">
                  {copiado ? "Copiado ✓" : "Copiar"}
                </button>
                <span className="font-mono text-[10px] leading-[1.6] text-steel">
                  El mismo texto vale para la web y para coches.net o Wallapop.
                </span>
              </div>
            </div>

            <label className="block">
              <span className="label mb-2 block">Equipamiento (uno por línea)</span>
              <textarea value={f.equipamiento} onChange={(e) => setF({ ...f, equipamiento: e.target.value })} rows={5}
                className="w-full resize-y border border-steel/30 bg-transparent px-4 py-3 font-mono text-[12px] leading-[1.5] text-graphite focus:border-graphite focus:outline-none" />
            </label>

            {/* --- Fotos --- */}
            <div className="border border-steel/25 p-4">
              <p className="label">Fotos de la unidad</p>
              <p className="mt-2 font-mono text-[10px] leading-[1.7] text-steel">
                Solo fotos propias o cedidas por el vendedor. Se convierten a WebP y se
                reducen a 2048 px en tu navegador antes de subirse. La primera es la
                principal; sin ninguna, la ficha sale con el marcador de foto pendiente.
              </p>

              <input
                type="file" accept="image/*" multiple
                onChange={(e) => { void elegirFotos(e.target.files); e.target.value = ""; }}
                className="mt-4 block w-full font-mono text-[11px] text-steel file:mr-4 file:border-0 file:bg-graphite file:px-4 file:py-2.5 file:font-mono file:text-[10px] file:uppercase file:tracking-label file:text-bone"
              />

              {pendientes.length ? (
                <div className="mt-4">
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {pendientes.map((p, i) => (
                      <figure key={p.vistaPrevia} className="relative">
                        <img src={p.vistaPrevia} alt="" className="aspect-[4/3] w-full object-cover" />
                        <figcaption className="mt-1 font-mono text-[9px] leading-tight text-steel">
                          {kb(p.original)} → {kb(p.archivo.size)}
                        </figcaption>
                        <button
                          type="button"
                          onClick={() => {
                            URL.revokeObjectURL(p.vistaPrevia);                            setPendientes((prev) => prev.filter((_, j) => j !== i));
                          }}
                          className="absolute right-0 top-0 bg-graphite px-2 py-1 font-mono text-[10px] text-bone"
                          aria-label="Quitar"
                        >
                          ×
                        </button>
                      </figure>
                    ))}
                  </div>
                  <button type="button" onClick={subirFotos} disabled={subiendo || !token.trim()}
                    className="mt-3 bg-port px-5 py-3 font-mono text-[10px] uppercase tracking-label text-graphite disabled:opacity-40">
                    {subiendo ? "Subiendo…" : `Subir ${pendientes.length} foto${pendientes.length > 1 ? "s" : ""}`}
                  </button>
                  {!token.trim() ? (
                    <p className="mt-2 font-mono text-[10px] text-steel">Hace falta el token para subir.</p>
                  ) : null}
                </div>
              ) : null}

              {fotos.length ? (
                <ul className="mt-4 flex flex-col gap-2">
                  {fotos.map((u, i) => (
                    <li key={u} className="flex items-center gap-3 border-b border-steel/20 pb-2">
                      <img src={u} alt="" className="h-12 w-16 shrink-0 object-cover" />
                      <span className="min-w-0 flex-1 truncate font-mono text-[10px] text-steel">{u}</span>
                      {i === 0 ? (
                        <span className="shrink-0 font-mono text-[9px] uppercase tracking-label text-port-ink">Principal</span>
                      ) : (
                        <button type="button" onClick={() => setFotos((p) => [u, ...p.filter((x) => x !== u)])}
                          className="shrink-0 font-mono text-[9px] uppercase tracking-label text-steel underline">
                          Principal
                        </button>
                      )}
                      <button type="button" onClick={() => setFotos((p) => p.filter((x) => x !== u))}
                        className="shrink-0 font-mono text-[10px] text-danger">×</button>
                    </li>
                  ))}
                </ul>
              ) : null}

              {avisoFoto ? (
                <p className="mt-3 border-l-2 border-danger pl-3 font-mono text-[11px] leading-[1.6] text-danger">
                  {avisoFoto}
                </p>
              ) : null}
            </div>

            <label className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-label text-graphite">
              <input type="checkbox" checked={reservada} onChange={(e) => setReservada(e.target.checked)} />
              Marcar como reservada
            </label>

            {Object.keys(spec).length ? (
              <div className="border border-steel/25 p-4">
                <p className="label mb-3">Ficha técnica detectada</p>
                <dl className="grid grid-cols-2 gap-x-6">
                  {Object.entries(spec).map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3 border-b border-steel/20 py-1.5">
                      <dt className="font-mono text-[10px] text-steel">{ETIQUETAS[k] ?? k}</dt>
                      <dd className="font-mono text-[11px] text-graphite">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}

            {slug ? <p className="font-mono text-[11px] text-steel">URL: /unidades/{slug}</p> : null}

            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => enviar(true)} disabled={!listo || enviando}
                className="bg-graphite px-6 py-4 font-mono text-[10px] uppercase tracking-label text-bone disabled:opacity-40">
                {enviando ? "Guardando…" : "Publicar"}
              </button>
              <button type="button" onClick={() => enviar(false)} disabled={!listo || enviando}
                className="border border-graphite px-6 py-4 font-mono text-[10px] uppercase tracking-label text-graphite disabled:opacity-40">
                Guardar borrador
              </button>
            </div>

            {estado ? (
              <p className={`border-l-2 pl-4 font-mono text-[12px] leading-[1.6] ${
                estado.tipo === "ok" ? "border-port text-graphite" : "border-danger text-danger"
              }`}>
                {estado.texto}
              </p>
            ) : null}
          </section>
        </div>
      </div>
    </main>
  );
}

function Campo({
  etiqueta, valor, onChange, ayuda, tipo = "text",
}: { etiqueta: string; valor: string; onChange: (v: string) => void; ayuda?: string; tipo?: string }) {
  return (
    <label className="block">
      <span className="label mb-2 block">{etiqueta}</span>
      <input type={tipo} value={valor} onChange={(e) => onChange(e.target.value)}
        className="w-full border border-steel/30 bg-transparent px-4 py-3 font-mono text-[13px] text-graphite focus:border-graphite focus:outline-none" />
      {ayuda ? <span className="mt-2 block font-mono text-[10px] leading-[1.6] text-steel">{ayuda}</span> : null}
    </label>
  );
}