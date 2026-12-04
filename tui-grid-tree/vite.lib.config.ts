import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "dist/lib",
    emptyOutDir: true,
    lib: {
      entry: "src/index.ts",
      name: "TuiGridTree",
      formats: ["es", "cjs", "iife"],
      fileName: (format) => {
        if (format === "es") return "tui-grid-tree.js";
        if (format === "cjs") return "tui-grid-tree.cjs";
        return "tui-grid-tree.iife.js";
      },
    },
  },
});
