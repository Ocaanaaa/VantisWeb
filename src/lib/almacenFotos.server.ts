import { randomBytes } from "node:crypto";

export type Destino = "r2" | "blob" | "disco" | null;

export function destino(): Destino {
  if (process.env.STORAGE_DRIVER === "r2") return "r2";
  const token = process.env.BLOB_READ_WRITE_TOKEN ?? "";
  const storeId = process.env.BLOB_STORE_ID ?? "";
  const dir = process.env.MEDIA_DIR ?? "";
  return token || storeId ? "blob" : dir ? "disco" : null;
}

export function diagnostico() {
  return {
    tieneTokenBlob: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
    tieneIdBlob: Boolean(process.env.BLOB_STORE_ID),
    tieneDirectorio: Boolean(process.env.MEDIA_DIR),
    usaR2: process.env.STORAGE_DRIVER === "r2",
  };
}

const TIPOS: Record<string, string> = {
  "image/webp": "webp",
  "image/jpeg": "jpg",
  "image/png": "png",
};
export const TIPOS_ACEPTADOS = Object.keys(TIPOS);
export const TAMANO_MAXIMO = 12 * 1024 * 1024;

function nombrarArchivo(referencia: string, tipo: string): string {
  const base = referencia
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\\u0300-\\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "unidad";
  return `${base}-${randomBytes(4).toString("hex")}.${TIPOS[tipo]}`;
}

/**
 * Acceso dinámico al binding para que el mismo repositorio siga compilando
 * en Vercel mientras se valida Cloudflare.
 */
async function bucketR2(): Promise<any> {
  const modulo = "cloudflare:workers";
  const runtime = await import(/* @vite-ignore */ modulo);
  return runtime.env?.VANTIS_PHOTOS ?? null;
}

async function subirAR2(nombre: string, datos: ArrayBuffer, tipo: string): Promise<string> {
  const bucket = await bucketR2();
  if (!bucket) throw new Error("No está disponible el bucket R2 VANTIS_PHOTOS.");
  const key = `unidades/${nombre}`;
  await bucket.put(key, datos, {
    httpMetadata: { contentType: tipo },
  });
  return `/media/${key}`;
}

function idDelAlmacen(token: string): string {
  return token.split("_")[3] ?? "";
}

async function subirABlob(nombre: string, datos: ArrayBuffer, tipo: string): Promise<string> {
  const token = process.env.BLOB_READ_WRITE_TOKEN ?? "";
  const storeId = process.env.BLOB_STORE_ID ?? "";
  const api = process.env.VERCEL_BLOB_API_URL ?? "https://vercel.com/api/blob";
  if (!token) throw new Error("Falta BLOB_READ_WRITE_TOKEN para escribir en el almacén antiguo.");

  const ruta = `unidades/${nombre}`;
  const res = await fetch(`${api}/?pathname=${encodeURIComponent(ruta)}`, {
    method: "PUT",
    headers: {
      authorization: `Bearer ${token}`,
      "x-api-version": "12",
      "x-vercel-blob-store-id": storeId || idDelAlmacen(token),
      "x-vercel-blob-access": "public",
      "x-content-type": tipo,
      "x-add-random-suffix": "0",
    },
    body: Buffer.from(datos),
  });
  if (!res.ok) {
    const detalle = await res.text().catch(() => "");
    throw new Error(`Vercel Blob ha respondido ${res.status}. ${detalle.slice(0, 300)}`);
  }
  const cuerpo = await res.json() as { url?: string };
  if (!cuerpo.url) throw new Error("Vercel Blob no ha devuelto la URL de la foto.");
  return cuerpo.url;
}

export async function guardarFoto(
  datos: ArrayBuffer,
  tipo: string,
  referencia: string,
): Promise<string> {
  if (!TIPOS[tipo]) throw new Error(`Tipo de imagen no admitido: ${tipo}`);
  if (datos.byteLength > TAMANO_MAXIMO) {
    throw new Error(`La imagen pesa ${(datos.byteLength / 1048576).toFixed(1)} MB; el máximo son 12 MB.`);
  }

  const nombre = nombrarArchivo(referencia, tipo);
  const destinoActual = destino();

  if (destinoActual === "r2") return subirAR2(nombre, datos, tipo);
  if (destinoActual === "blob") return subirABlob(nombre, datos, tipo);

  if (destinoActual === "disco") {
    const dir = process.env.MEDIA_DIR ?? "";
    const { mkdir, writeFile } = await import("node:fs/promises");
    const { join } = await import("node:path");
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, nombre), Buffer.from(datos));
    return `/media/subidas/${nombre}`;
  }

  throw new Error("No hay almacenamiento de fotos configurado. Configura R2 en Cloudflare o Blob en Vercel.");
}
