import type { Request, Response } from "express";
import z from "zod";
import { prisma } from "../models/index.ts";


export async function getAllLevels(req: Request, res: Response) {
  // Récupérer les levels de la BDD via notre ORM
  const levels = await prisma.level.findMany();

  // Les renvoyer
  res.json(levels);
}


export async function createLevel(req: Request, res: Response) {
  // Controller le champ "name"
  // const levelName = req.body.name;

  // VALIDATION DU BODY A LA MAIN
  // if (typeof levelName !== "string") {
  //   res.status(422).json({ error: "name should be a string" }); // Répond au client
  //   return; // Arrête la fonction
  // }

  // VALIDATION DE BODY A L'AIDE DE ZOD
  const createLevelSchema = z.object({
    name: z.string().min(1)
  });
  const { data, error } = createLevelSchema.safeParse(req.body);
  if (error) { return res.status(422).json({ error: z.prettifyError(error) }); }
  const levelName = data.name;

  const createdLevel = await prisma.level.create({ data: { name: levelName } });

  res.json(createdLevel);
}
