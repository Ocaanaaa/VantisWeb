import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

const cloudflarePlugins =
  process.env.CLOUDFLARE_BUILD === "1"
    ? [cloudflare({ viteEnvironment: { name: "ssr" } })]
    : [];

export default defineConfig({
  // En Cloudflare el plugin va primero. En Vercel se conserva el build anterior
  // mientras validamos la migración.
  ssr: { noExternal: true },
  plugins: [...cloudflarePlugins, tsconfigPaths(), tanstackStart(), react(), tailwindcss()],
});
