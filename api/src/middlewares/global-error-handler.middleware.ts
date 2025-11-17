import type { NextFunction, Request, Response } from "express";

// Un middleware d'erreur dans express prend 4 paramètres
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function globalErrorHandler(error: Error, req: Request, res: Response, next: NextFunction) {
  // Logger (pour les dev qui debuggent)
  console.error(error);

  // Répondre au client par une 500
  res.status(500).json({ error: "Unexpected server error" });
}
