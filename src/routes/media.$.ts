import { createFileRoute } from "@tanstack/react-router";
import { env } from "cloudflare:workers";

type R2ObjectLike = {
  body: ReadableStream;
  httpEtag?: string;
  httpMetadata?: { contentType?: string };
};

function bucketR2(): { get(key: string): Promise<R2ObjectLike | null> } | null {
  return (env as any).VANTIS_PHOTOS ?? null;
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
          const bucket = bucketR2();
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
