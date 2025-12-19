import { defineConfig, Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import svgoPlugin from "vite-plugin-svgo";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8082,
    fs: {
      allow: [
        ".",
        "./client",
        "./shared",
        "../../node_modules",
        "../../../us-transparency-laws-database",
      ],
      deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "server/**"],
    },
  },
  build: {
    outDir: "dist/spa",
    rollupOptions: {
      // Don't externalize workspace packages - bundle them
      external: [],
    },
  },
  optimizeDeps: {
    exclude: ["@hole-foundation/transparency-database"],
    // Include workspace packages for optimization
    include: ["@hole/tailgrids-components", "@hole/shared"],
  },
  ssr: {
    noExternal: [
      "@hole-foundation/transparency-database",
      "@hole/tailgrids-components",
      "@hole/shared",
    ],
  },
  plugins: [
    react(),
    svgoPlugin({
      svgoConfig: {
        plugins: [
          {
            name: "preset-default",
            params: {
              overrides: {
                removeViewBox: false,
                cleanupIds: false,
              },
            },
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
      "@shared": path.resolve(__dirname, "../../packages/shared"),
    },
  },
}));
