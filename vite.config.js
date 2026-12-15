import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Libraries change far less often than the site's own code, so each gets its
// own file and returning visitors keep them cached across deploys.
const VENDOR_CHUNKS = {
  react: ["react", "react-dom", "scheduler"],
  gsap: ["gsap", "@gsap/react", "lenis"],
};

// Lets the browser fetch the hero's 3D badge alongside the main code. Desktop
// only, so phones spend their first bandwidth on the text.
const preloadBadge = {
  name: "preload-badge",
  transformIndexHtml: {
    order: "post",
    handler(_html, { bundle }) {
      const chunk = Object.values(bundle ?? {}).find((c) => c.type === "chunk" && c.name === "Lanyard");
      if (!chunk) return undefined;
      return [
        {
          tag: "link",
          attrs: { rel: "modulepreload", crossorigin: true, media: "(min-width: 1024px)", href: `/${chunk.fileName}` },
          injectTo: "head",
        },
      ];
    },
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadBadge],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          for (const [name, packages] of Object.entries(VENDOR_CHUNKS)) {
            if (packages.some((pkg) => id.includes(`/node_modules/${pkg}/`))) return name;
          }
          return undefined;
        },
      },
    },
  },
});
