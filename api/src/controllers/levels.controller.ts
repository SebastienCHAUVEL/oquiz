import type { Request, Response } from "express";
import z from "zod";
import { prisma } from "../models/index.ts";
import { ConflictError } from "../lib/errors.ts";


export async function getAllLevels(req: Request, res: Response) {
  // Récupérer les levels de la BDD via notre ORM
  const levels = await prisma.level.findMany();

  // Les renvoyer
  res.json(levels);
}

export async function createLevel(req: Request, res: Response) {
  // Créer un schéma de validation
  const createLevelSchema = z.object({
    name: z.string().min(1)
  });

  // Valider les données avec Zod et récupérer les infos importantes
  const { name: levelName } = createLevelSchema.parse(req.body); // Lève une exception si la validation ne passe pas ==> transferée au global erreur handler

  // Vérifier que le niveau n'existe pas déjà
  await assertLevelNameIsAvailable(levelName);

  // Ajouter le niveau en BDD
  const createdLevel = await prisma.level.create({ data: { name: levelName } });

  // Répondre au client
  res.status(201).json(createdLevel);
}

async function assertLevelNameIsAvailable(levelName: string) {
  const nbOfLevelExisting = await prisma.level.count({ where: { name: levelName } }); // On compte le nombre de niveau avec déjà le même nom
  if (nbOfLevelExisting > 0) {
    throw new ConflictError(`Level name '${levelName}' already exists`);
  }
}
