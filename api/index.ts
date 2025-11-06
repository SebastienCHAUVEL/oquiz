import express from "express";
import { config } from "./config.ts";

// Create Express app
const app = express();

console.log(process.env);

// Configure app
app.get("/", (req, res) => {
  const ip = req.ip;
  const date = new Date();
  const headers = req.headers;
  res.json({ ip, date, headers });
});


// Start a HTTP server
app.listen(config.port, () => {
  console.log(`Server started at http://localhost:${config.port}`);
});

