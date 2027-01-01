import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readdirSync, statSync } from "node:fs";

function htmlEntries(directory: string): string[] {
  return readdirSync(directory).flatMap((name) => {
    if (name === "node_modules" || name === "dist" || name === ".git") return [];
    const path = resolve(directory, name);
    if (statSync(path).isDirectory()) return htmlEntries(path);
    return path.endsWith(".html") ? [path] : [];
  });
}

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: { alias: { "@": resolve(root, "src") } },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: { input: htmlEntries(root) },
  },
});
