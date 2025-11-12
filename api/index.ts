import express from "express";
import cors from "cors";
import { config } from "./config.ts";
import { router as apiRouter } from "./src/routers/index.router.ts";

// Create Express app
const app = express();

// Autoriser les CORS (Cross-Origin Requests)
app.use(cors({ origin: config.allowedOrigin }));

// Configure app
app.use("/api", apiRouter);

// Start a HTTP server
app.listen(config.port, () => {
  console.log(`Server started at http://localhost:${config.port}`);
});

