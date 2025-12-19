import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { handleDemo } from "./routes/demo";
import transparencyRoutesV1 from "./routes/transparency";
import transparencyRoutesV2 from "./routes/transparency-v2";

// Load environment variables from .env file
dotenv.config();

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    res.json({ message: "pong" });
  });

  app.get("/api/demo", handleDemo);

  // Transparency API v1 (original - uses placeholder schema)
  app.use("/api/transparency", transparencyRoutesV1);

  // Transparency API v2 (NEW - uses existing Neon database with 990 rights!)
  app.use("/api/v2/transparency", transparencyRoutesV2);

  return app;
}
