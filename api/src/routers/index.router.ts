import { Router } from "express";

export const router = Router();

router.get("/health", (req, res) => {
  const status = true;
  const ip = req.ip;
  const date = new Date();
  const headers = req.headers;
  res.json({ status, ip, date, headers });
});

