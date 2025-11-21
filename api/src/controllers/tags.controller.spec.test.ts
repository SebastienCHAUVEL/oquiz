import { describe, it } from "node:test";
import { prisma } from "../models/index.ts";
import assert from "node:assert";
import { adminRequester, generateQuizzes } from "../../test/index.ts";

describe("[GET] /tags", () => {
  it("should return all tags with their quizzes", async () => {
    // ARRANGE
    // Add an user for quizzes
    const databaseUser = await prisma.user.create({ data: {
      firstname: "John", lastname: "Doe", email: "john@oclock.io", password: "1234"
    } });
    // Add quizzes to test tags
    const quizzes = await prisma.quiz.createManyAndReturn({ data: [
      { title: "test", description: "test", author_id: databaseUser.id},
      { title: "test 2", description: "test", author_id: databaseUser.id},
    ] });
    // Add tags
    const trash = await prisma.tag.create({
      data: {
        name: "Trash",
        quizzes: {
          create: [
            { quiz: { connect: { id: quizzes[0].id } } },
            { quiz: { connect: { id: quizzes[1].id } } }
          ]
        }
      },
      include: {
        quizzes: {
          select: {
            quiz: {
              select: {
                id: true,
                title: true
              }
            }
          }
        }
      }
    });
    const bloody = await prisma.tag.create({
      data: {
        name: "Sanglant",
        parent_id: trash.id,
        quizzes: {
          create: [
            { quiz: { connect: { id: quizzes[0].id } } }
          ]
        }
      },
      include: {
        quizzes: {
          select: {
            quiz: {
              select: {
                id: true,
                title: true
              }
            }
          }
        }
      }
    });

      
    // ACT
    // --> faire l'appel de la route
    const { data: body } = await adminRequester.get("/tags"); // CALL HTTP
    
    console.log(trash.quizzes);
    

    // ASSERT
    // --> Vérifier que la réponse contient 2 niveaux
    assert.deepStrictEqual(body, [
      {
        id: trash.id,
        name: trash.name,
        parent_id: trash.parent_id,
        quizzes: trash.quizzes,
      },
      {
        id: bloody.id,
        name: bloody.name,
        parent_id: bloody.parent_id,
        quizzes: bloody.quizzes,
      }
    ]);
  });
});
