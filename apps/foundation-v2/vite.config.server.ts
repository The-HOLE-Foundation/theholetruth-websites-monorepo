import { defineConfig } from "vite";
import path from "path";

// Server build configuration - builds Hono worker for Cloudflare Workers
export default defineConfig({
  build: {
    lib: {
      entry: path.resolve(__dirname, "server/worker-build.ts"),
      name: "worker-build",
      fileName: "worker-build",
      formats: ["es"],
    },
    outDir: "dist/server",
    target: "node22",
    ssr: true,
    rollupOptions: {
      external: [
        // Node.js built-ins
        "fs",
        "path",
        "url",
        "http",
        "https",
        "os",
        "crypto",
        "stream",
        "util",
        "events",
        "buffer",
        "querystring",
        "child_process",
        // Cloudflare Workers built-ins
        "__STATIC_CONTENT_MANIFEST",
      ],
      // Bundle everything else (including @cloudflare/kv-asset-handler)
      output: {
        format: "es",
        entryFileNames: "[name].mjs",
      },
    },
    minify: false, // Keep readable for debugging
    sourcemap: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
      "@shared": path.resolve(__dirname, "../../packages/shared"),
    },
  },
  define: {
    "process.env.NODE_ENV": '"production"',
  },
});
