import express from "express";

// Create Express app
const app = express();

// Configure app
app.get("/", (req, res) => {
  const ip = req.ip;
  const date = new Date();
  const headers = req.headers;
  res.json({ ip, date, headers });
});

// Start a HTTP server
const port = 3000;
app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`);
});

