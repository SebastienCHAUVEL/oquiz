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
  try {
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
  
    // Vérifier que le niveau n'existe pas déjà avant de le créer
    const nbOfLevelExisting = await prisma.level.count({ where: { name: levelName } }); // On compte le nombre de niveau avec déjà le même nom
    if (nbOfLevelExisting > 0) {
      return res.status(409).json({ error: `Level name '${levelName}' already exists` });
    }
  
    const createdLevel = await prisma.level.create({ data: { name: levelName } });
  
    res.status(201).json(createdLevel);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Unexpected server error" });
  }
}
