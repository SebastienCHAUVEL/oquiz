import type { Request, Response } from "express";
import argon2 from "argon2";
import z from "zod";
import { prisma } from "../models/index.ts";
import { ConflictError } from "../lib/errors.ts";

export async function registerUser(req: Request, res: Response) {
  // Validation des données
  // Schéma de validation pour le body : 
  // - firstname: string, non vide
  // - lastname: string, non vide
  // - email: string, non vide
  // - password: string, non vide, min 8 caractères, au moins 1 chiffre, 1 majuscule, 1 minuscule
  const registerUserBodySchema = z.object({
    firstname: z.string().min(1),
    lastname: z.string().min(1),
    email: z.email(),
    password: z.string()
      .min(8)
      .regex(/[a-z]/, "Password should contain a lowercased character")
      .regex(/[A-Z]/, "Password should contain a uppercased character")
      .regex(/[0-9]/, "Password should contain a digit")
      .regex(/[^a-zA-Z0-9]/, "Password should contain a special character")
  });

  // Récupère et parse le body
  const { firstname, lastname, email, password } = registerUserBodySchema.parse(req.body);

  // Autre vérification : email non déjà pris => 409 (Conflict)
  const alreadyExistingUser = await prisma.user.findFirst({ where: { email } });
  if (alreadyExistingUser) {
    throw new ConflictError("Email already taken");
  }

  // Hacher le mot de passe (bcrypt, argon2, scrypt)
  const hashedPassword = await argon2.hash(password);

  // Appel de la BDD pour enregistrer l'utilisateur
  const createdUser = await prisma.user.create({
    data: {
      firstname,
      lastname,
      email,
      password: hashedPassword
    },
    omit: {
      password: true
    }
  });

  // Réponse au client : 
  // - id / firstname / lastname / email / created_at / updated_at  (PAS LE PASSWORD HACHÉ)
  // Attention : avec Omit, il faut penser à faire un test pour vérifier qu'aucun autre champs n'est renvoyé, sous peine de prendre le risque futur de renvoyer un nouveau champ confidentiel par erreur
  res.status(201).json(createdUser);
}

export async function loginUser(req: Request, res: Response) {
  // Récupérer l'email et le mot de passe depuis le body

  // Récupérer l'utilisateur en BDD

  // Si pas d'utilisateur => 401

  // Compare les mots de passe (celui fourni dans le body avec celui haché de la BDD).

  // Si pas de match => 401

  // Génère un JWT
  // - Payload : 
  //   - userId
  //   - role (quand on l'aura)
  // Signer : 
  //   - JWT_SECRET dans le .env (-> config.ts)
  // Durée de vie : 
  //   - 1h dans l'.env (-> config.ts)

  // (Bonus) Le renvoyer dans les cookies
 
  // Le renvoyer dans le BODY
  res.json({});
}

