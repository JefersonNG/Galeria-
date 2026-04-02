import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["server/main.ts"],
  format: ["esm"], // Node padrão
  target: "node18",
  outDir: "server/dist",
  sourcemap: true,
  clean: true,
  splitting: false,
  dts: false, // true se for lib
});
