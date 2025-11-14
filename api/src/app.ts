import express from "express";
import cors from "cors";
import { config } from "../config.ts";
import { router as apiRouter } from "./routers/index.router.ts";

// Create Express app
export const app = express();

// Autoriser les CORS (Cross-Origin Requests)
app.use(cors({ origin: config.allowedOrigin }));

// Configure app
app.use("/api", apiRouter);

// On sépare l'index afin :
// - définir l'app (app.ts)
// - lancer les serveurs (index.ts (prod/dev) et global-setup.ts (test))
