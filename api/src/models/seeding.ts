// Échantillonnage
import { prisma } from "./index.ts";

// Ajouter quelques utilisateurs dans la BDD
await prisma.user.createMany({ data: [
  { firstname: "Alice", lastname: "Oclock", email: "alice@oclock.io", password: "password" },
  { firstname: "Bob", lastname: "Oclock", email: "bob@oclock.io", password: "password" },
  { firstname: "Carol", lastname: "Oclock", email: "caroline@oclock.io", password: "password" }
]});

// Ajouter quelques levels dans la BDD
await prisma.level.createMany({ data: [
  { name: "Facile" },
  { name: "Moyen" },
  { name: "Difficile" },
]});

// Déconnecter le client Prisma
await prisma.$disconnect();
