import { env as cloudflareEnv } from "cloudflare:workers";

/** Lee primero bindings/secrets de Workers y después variables de Node/Vercel. */
export function getEnv(name: string): string {
  const workerValue = (cloudflareEnv as Record<string, unknown>)[name];
  if (typeof workerValue === "string") return workerValue;
  const nodeValue = process.env[name];
  return typeof nodeValue === "string" ? nodeValue : "";
}

export function getR2Bucket(): any {
  return (cloudflareEnv as any).VANTIS_PHOTOS ?? null;
}
