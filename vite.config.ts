import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { fileURLToPath } from "node:url";

const cloudflareBuild = process.env.CLOUDFLARE_BUILD === "1";
const cloudflarePlugins = cloudflareBuild
  ? [cloudflare({ viteEnvironment: { name: "ssr" } })]
  : [];

export default defineConfig({
  // En Vercel se usa un stub para que el mismo código pueda compilar sin
  // el runtime de Cloudflare. En Workers se resuelve el módulo nativo.
  resolve: {
    alias: cloudflareBuild
      ? {}
      : {
          "cloudflare:workers": fileURLToPath(
            new URL("./src/lib/cloudflare-workers.stub.ts", import.meta.url),
          ),
        },
  },
  ssr: { noExternal: true },
  plugins: [...cloudflarePlugins, tsconfigPaths(), tanstackStart(), react(), tailwindcss()],
});
