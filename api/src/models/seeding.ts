// Échantillonnage
import argon2 from "argon2";
import { prisma } from "./index.ts";

// Ajouter quelques utilisateurs dans la BDD
await prisma.user.createMany({ data: [
  { firstname: "Alice", lastname: "Oclock", email: "alice@oclock.io", password: await argon2.hash("password"), role: "admin" },
  { firstname: "Bob", lastname: "Oclock", email: "bob@oclock.io", password: await argon2.hash("password") },
  { firstname: "Carol", lastname: "Oclock", email: "caroline@oclock.io", password: await argon2.hash("password") }
]});

// Ajouter quelques levels dans la BDD
await prisma.level.createMany({ data: [
  { name: "Facile" },
  { name: "Moyen" },
  { name: "Difficile" },
]});

// Ajouter quelques thèmes
await prisma.tag.createMany({ data: [
  { id: 1, name: "Sport", author_id: 1 },
  { id: 2, name: "Cuisine", author_id: 1, color: "#ff00ff" },
  { id: 3, name: "Web Dev", author_id: 1 },
  { id: 4, name: "Frontend", author_id: 1, parent_tag_id: 3 },
  { id: 5, name: "Backend", author_id: 1, parent_tag_id: 3 }
]});


// Déconnecter le client Prisma
await prisma.$disconnect();
