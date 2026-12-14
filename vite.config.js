import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Libraries change far less often than the site's own code, so each gets its
// own file and returning visitors keep them cached across deploys.
const VENDOR_CHUNKS = {
  react: ["react", "react-dom", "scheduler"],
  gsap: ["gsap", "@gsap/react", "lenis"],
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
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
