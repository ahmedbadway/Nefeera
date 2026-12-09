import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { config as clientConfig } from "./src/data/Config.js";

export default defineConfig({
  // GitHub Pages serves a project repo from https://<user>.github.io/Nefeera/,
  // so every built URL needs that prefix. Overridable for hosts that serve from
  // the domain root (Vercel, Netlify, a custom domain): BASE_PATH=/ npm run build
  //
  // Runtime asset paths from Content.js are joined to this at render time by
  // src/utils/ResolveAssetPath.js.
  base: process.env.BASE_PATH || "/Nefeera/",
  plugins: [react(), injectDefaultTheme()],
  build: {
    outDir: "dist",
    assetsInlineLimit: 0,
  },
});

/**
 * Writes `defaultTheme` from src/data/Config.js into the no-flash theme script
 * in index.html, so the client's choice applies from the very first paint.
 */
function injectDefaultTheme() {
  return {
    name: "inject-default-theme",
    transformIndexHtml(html) {
      const theme = ["light", "dark"].includes(clientConfig.defaultTheme)
        ? clientConfig.defaultTheme
        : "system";
      return html.replace("%NEFEERA_DEFAULT_THEME%", theme);
    },
  };
}
