import express from "express";
import { config } from "./config.ts";
import { router as apiRouter } from "./src/routers/index.router.ts";

// Create Express app
const app = express();

// Configure app
app.use("/api", apiRouter);


// Start a HTTP server
app.listen(config.port, () => {
  console.log(`Server started at http://localhost:${config.port}`);
});

