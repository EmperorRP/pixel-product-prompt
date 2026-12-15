import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "node:path";
import { componentTagger } from "lovable-tagger";

export default defineConfig(({ mode }) => ({
  server: { host: "localhost", port: 8080 },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  worker: { format: "es" },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  build: {
    rollupOptions: {
      input: {
        portfolio: path.resolve(__dirname, "index.html"),
        work: path.resolve(__dirname, "work/index.html"),
        projects: path.resolve(__dirname, "projects/index.html"),
        blog: path.resolve(__dirname, "blog/index.html"),
        post: path.resolve(__dirname, "blog/application-pipeline/index.html"),
        brightstar: path.resolve(__dirname, "projects/brightstar/index.html"),
        tools: path.resolve(__dirname, "tools/index.html"),
      },
    },
  },
}));
