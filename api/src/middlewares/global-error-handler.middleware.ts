import type { NextFunction, Request, Response } from "express";
import z from "zod";

// Un middleware d'erreur dans express prend 4 paramètres
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function globalErrorHandler(error: Error, req: Request, res: Response, next: NextFunction) {
  // Logger (pour les dev qui debuggent)
  console.error(error);

  // Si l'error est une erreur de validation Zod
  if (error instanceof z.ZodError) {
    // Alors, on renvoie une 422
    res.status(422).json({ error: z.prettifyError(error) });
    return; // On arrête la fonction
  }

  // Répondre au client par une 500
  res.status(500).json({ error: "Unexpected server error" });
}
