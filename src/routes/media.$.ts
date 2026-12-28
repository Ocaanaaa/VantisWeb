import { createFileRoute } from "@tanstack/react-router";

type R2ObjectLike = {
  body: ReadableStream;
  httpEtag?: string;
  httpMetadata?: { contentType?: string };
};

async function bucketR2(): Promise<{ get(key: string): Promise<R2ObjectLike | null> } | null> {
  const modulo = "cloudflare:workers";
  const runtime = await import(/* @vite-ignore */ modulo);
  return runtime.env?.VANTIS_PHOTOS ?? null;
}

export const Route = createFileRoute("/media/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const key = String(params._splat ?? "");
        if (!key || key.startsWith("/") || key.split("/").includes("..")) {
          return new Response("Not found", { status: 404 });
        }

        try {
          const bucket = await bucketR2();
          if (!bucket) return new Response("Not found", { status: 404 });
          const object = await bucket.get(key);
          if (!object) return new Response("Not found", { status: 404 });

          const headers = new Headers();
          if (object.httpMetadata?.contentType) {
            headers.set("content-type", object.httpMetadata.contentType);
          }
          if (object.httpEtag) headers.set("etag", object.httpEtag);
          headers.set("cache-control", "public, max-age=31536000, immutable");
          return new Response(object.body, { headers });
        } catch (error) {
          console.error("[media] no se ha podido leer R2:", error);
          return new Response("Error al servir la imagen", { status: 500 });
        }
      },
    },
  },
});
