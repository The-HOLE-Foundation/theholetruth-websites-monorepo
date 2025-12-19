import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import transparencyRoutes from "./routes/transparency";
import foiaGeneratorRoutes from "./routes/foia-generator";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Transparency map API routes
  app.use("/api/transparency", transparencyRoutes);

  // FOIA Generator API routes
  app.use("/api/foia-generator", foiaGeneratorRoutes);

  return app;
}
