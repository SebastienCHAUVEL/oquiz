import type { Request, Response } from "express";
import { prisma } from "../models/index.ts";

export async function getAllLevels(req: Request, res: Response) {
  // Récupérer les levels de la BDD via notre ORM
  const levels = await prisma.level.findMany();

  // Les renvoyer
  res.json(levels);
}


export async function createLevel(req: Request, res: Response) {
  const name = req.body.name;

  const createdLevel = await prisma.level.create({ data: { name: name } });

  res.json(createdLevel);
}
