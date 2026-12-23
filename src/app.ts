import compression from "compression";
import cors from "cors";
import express from "express";
import morgan from "morgan";
import statsRoutes from "./routes/stats";
import testCaseRoutes from "./routes/testcases";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(compression());
  app.use(express.json());
  app.use(morgan("dev"));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });
  app.use("/api/test-cases", testCaseRoutes);
  app.use("/api/stats", statsRoutes);

  return app;
}
