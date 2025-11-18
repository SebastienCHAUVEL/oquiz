import type { Request, Response } from "express";

export async function registerUser(req: Request, res: Response) {
  // Validation des données
  // Schéma de validation pour le body : 
  // - firstname: string, non vide
  // - lastname: string, non vide
  // - email: string, non vide
  // - password: string, non vide, min 8 caractères, au moins 1 chiffre, 1 majuscule, 1 minuscule

  // Récupère et parse le body

  // Autre vérification : email non déjà pris => 409 (Conflict)

  // Hacher le mot de passe (bcrypt, argon2, scrypt)

  // Appel de la BDD pour enregistrer l'utilisateur

  // Réponse au client : 
  // - id / firstname / lastname / email / created_at / updated_at  (PAS LE PASSWORD HACHÉ)

  res.json({});
}
