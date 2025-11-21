// Échantillonnage
import argon2 from "argon2";
import { prisma } from "./index.ts";

// Ajouter quelques utilisateurs dans la BDD
const alice = await prisma.user.create({ data: {
  firstname: "Alice", 
  lastname: "Oclock", 
  email: "alice@oclock.io", 
  password: await argon2.hash("password"), 
  role: "admin" 
}});
const bob = await prisma.user.create({ data: {
  firstname: "Bob", 
  lastname: "Oclock", 
  email: "bob@oclock.io", 
  password: await argon2.hash("password"), 
  role: "admin" 
}});
const carol = await prisma.user.create({ data: {
  firstname: "Carol", 
  lastname: "Oclock", 
  email: "caroline@oclock.io", 
  password: await argon2.hash("password"), 
  role: "admin" 
}});

// Ajouter quelques levels dans la BDD
await prisma.level.createMany({ data: [
  { name: "Facile" },
  { name: "Moyen" },
  { name: "Difficile" },
]});

// Ajouter quelques quizzes dans la BDD
const quizzes = await prisma.quiz.createManyAndReturn({ data: [
  { title: "Lord of the ring", description: "Quiz sur le seigneur des anneaux", author_id: alice.id},
  { title: "Horror show", description: "quizz sur les films d'horreurs", author_id: bob.id},
  { title: "South Park", description: "quizz sur south park", author_id: carol.id},
]});

// Ajouter quelques tags dans la BDD
const fantasy = await prisma.tag.create({
  data: {
    name: "Fantastique",
    quizzes: {
      create: [
        { quiz: { connect: { id: quizzes[0].id } } }
      ]
    }
  }
});

const trash = await prisma.tag.create({
  data: {
    name: "Trash",
    quizzes: {
      create: [
        { quiz: { connect: { id: quizzes[1].id } } },
        { quiz: { connect: { id: quizzes[2].id } } }
      ]
    }
  }
});

const cartoon = await prisma.tag.create({
  data: {
    name: "Dessin animé",
    quizzes: {
      create: [
        { quiz: { connect: { id: quizzes[2].id } } }
      ]
    }
  }
});

const bloody = await prisma.tag.create({
  data: {
    name: "Sanglant",
    parent_id: trash.id,
    quizzes: {
      create: [
        { quiz: { connect: { id: quizzes[1].id } } },
        { quiz: { connect: { id: quizzes[2].id } } }
      ]
    }
  }
});





// Déconnecter le client Prisma
await prisma.$disconnect();
