import path from "path";
import { createServer } from "./index";
import * as express from "express";
import serverless from "serverless-http";

const app = createServer();

// Detect if we're running in Cloudflare Workers
const isCloudflareWorkers = typeof process.env?.CF_PAGES !== 'undefined' ||
                            typeof globalThis.caches !== 'undefined';

// Only serve static files in Node.js (not Cloudflare Workers)
// Cloudflare Workers serves static files directly from the [site] bucket
if (!isCloudflareWorkers && import.meta.dirname) {
  // In Node.js, serve the built SPA files
  const __dirname = import.meta.dirname;
  const distPath = path.join(__dirname, "../spa");

  // Serve static files
  app.use(express.static(distPath));

  // Handle React Router - serve index.html for all non-API routes
  app.get("*", (req, res) => {
    // Don't serve index.html for API routes
    if (req.path.startsWith("/api/") || req.path.startsWith("/health")) {
      return res.status(404).json({ error: "API endpoint not found" });
    }

    res.sendFile(path.join(distPath, "index.html"));
  });
}

// Export handler for Cloudflare Workers
export default serverless(app);

// Also start server if running in Node.js (not Cloudflare Workers)
// This allows the same build to work in both environments
if (!isCloudflareWorkers) {
  const port = process.env.PORT || 3000;

  app.listen(port, () => {
    console.log(`🚀 Foundation v2 server running on port ${port}`);
    console.log(`📱 Frontend: http://localhost:${port}`);
    console.log(`🔧 API: http://localhost:${port}/api`);
  });

  // Graceful shutdown
  process.on("SIGTERM", () => {
    console.log("🛑 Received SIGTERM, shutting down gracefully");
    process.exit(0);
  });

  process.on("SIGINT", () => {
    console.log("🛑 Received SIGTERM, shutting down gracefully");
    process.exit(0);
  });
}
