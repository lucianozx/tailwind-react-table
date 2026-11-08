import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  clean: true,
  sourcemap: true,
  external: ["react", "react-dom", "@tanstack/react-table"],
  // Componente com estado: em Next.js (App Router) precisa ser Client Component.
  banner: { js: '"use client";' },
});
