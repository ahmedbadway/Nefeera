import { rmSync } from "node:fs";
import { resolve } from "node:path";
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
  plugins: [react(), injectDefaultTheme(), stripRepoOnlyFiles()],
  build: {
    outDir: "dist",
    assetsInlineLimit: 0,
    rollupOptions: {
      // 404.html is what GitHub Pages serves for any missing path.
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        notFound: resolve(import.meta.dirname, "404.html"),
      },
    },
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

/**
 * public/ is copied into dist/ wholesale, but some of it is for the repo only:
 *   - public/image/: the client's original uploads and the Arabic upload
 *     guide. The site serves the converted copies in assets/images/ instead.
 *   - the reference placeholder SVGs, read on GitHub, never by the site
 *     (placeholders are drawn inline at runtime by PlaceholderSvg.js).
 * Deleting them after the build keeps them out of the published site.
 */
function stripRepoOnlyFiles() {
  const repoOnly = [
    "image",
    "assets/placeholders",
    "assets/video/.gitkeep",
  ];
  return {
    name: "strip-repo-only-files",
    apply: "build",
    closeBundle() {
      for (const path of repoOnly) {
        rmSync(resolve(import.meta.dirname, "dist", path), { recursive: true, force: true });
      }
    },
  };
}
