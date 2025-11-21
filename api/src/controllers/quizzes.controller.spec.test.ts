import { describe, it } from "node:test";
import { prisma } from "../models/index.ts";
import assert from "node:assert";
import { adminRequester, authorRequester, generateQuizzes } from "../../test/index.ts";

describe("[GET] /quizzes", () => {
  it("should return all quizzes when no query params is requested", async () => {
    // ARRANGE
    const databaseUser = await prisma.user.create({ data: {
      firstname: "John", lastname: "Doe", email: "john@oclock.io", password: "1234"
    } });
    const quiz1 = await prisma.quiz.create({ data: 
      { 
        title: "test", 
        description: "test", 
        author_id: databaseUser.id,
        tags: {
          create: [
            {
              tag: {
                create: {
                  name: "Science-Fiction",
                }
              }
            }
          ]
        }
      },
    include: {
      tags: {
        select: {
          tag: {
            select: {
              id: true,
              name: true,
              parent: true,
              children: true
            }
          }
        }
      }
    }
    });
    const quiz2 = await prisma.quiz.create({ 
      data: { 
        title: "test 2", 
        description: "test", 
        author_id: databaseUser.id,
        tags: {
          create: [
            {
              tag: {
                connect: {
                  id: 1 // ID d'un tag existant
                }
              }
            },
            {
              tag: {
                create: {
                  name: "Aventure",
                }
              }
            }
          ]
        }
      },
      include: {
        tags: {
          select: {
            tag: {
              select: {
                id: true,
                name: true,
                parent: true,
                children: true
              }
            }
          }
        }
      }
    });
      
    // ACT
    const { data: body } = await adminRequester.get("/quizzes"); // CALL HTTP
      
    // ASSERT
    assert.deepStrictEqual(body, [
      {
        author: {
          id: databaseUser.id,
          firstname: databaseUser.firstname,
          lastname: databaseUser.lastname,
          email: databaseUser.email,
          created_at: databaseUser.created_at.toISOString(),
          updated_at: databaseUser.updated_at.toISOString()
        },
        tags: quiz1.tags,
        id: quiz1.id,
        title: quiz1.title,
        description: quiz1.description,
        author_id: quiz1.author_id,
        published_at: quiz1.published_at.toISOString(),
        updated_at: quiz1.updated_at.toISOString(),
      },
      {
        author: {
          id: databaseUser.id,
          firstname: databaseUser.firstname,
          lastname: databaseUser.lastname,
          email: databaseUser.email,
          created_at: databaseUser.created_at.toISOString(),
          updated_at: databaseUser.updated_at.toISOString()
        },
        tags: quiz2.tags,
        id: quiz2.id,
        title: quiz2.title,
        description: quiz2.description,
        author_id: quiz2.author_id,
        published_at: quiz2.published_at.toISOString(),
        updated_at: quiz2.updated_at.toISOString(),
      }
    ]);
  });
  it("should return 10 quizzes by page", async () => {
    // ARRANGE
    // Add an user for quizzes
    const databaseUser = await prisma.user.create({ data: {
      firstname: "John", lastname: "Doe", email: "john@oclock.io", password: "1234"
    } });
    // Add 20 quizzes to test pagination
    const quizzes = await generateQuizzes(databaseUser.id);
      
    // ACT
    const { data: body } = await adminRequester.get("/quizzes?page=2"); // CALL HTTP
      
    // ASSERT
    const expectRecordsArray = [];
    // Build the expected records
    for (let i = 10; i < 20; i++) {
      const record = {
        author: {
          id: databaseUser.id,
          firstname: databaseUser.firstname,
          lastname: databaseUser.lastname,
          email: databaseUser.email,
          created_at: databaseUser.created_at.toISOString(),
          updated_at: databaseUser.updated_at.toISOString()
        },
        tags: quizzes[i].tags,
        id: quizzes[i].id,
        title: quizzes[i].title,
        description: quizzes[i].description,
        author_id: quizzes[i].author_id,
        published_at: quizzes[i].published_at.toISOString(),
        updated_at: quizzes[i].updated_at.toISOString()
      };
      expectRecordsArray.push(record);    
    }
    assert.deepStrictEqual(body, expectRecordsArray);
  });
  
  it("should return the quizzes order by publication date", async () => {
    // ARRANGE
    const databaseUser = await prisma.user.create({ data: {
      firstname: "John", lastname: "Doe", email: "john@oclock.io", password: "1234"
    } });
    const quizzes = await generateQuizzes(databaseUser.id);
      
    // ACT
    const { data: body } = await adminRequester.get("/quizzes?order=recent"); // CALL HTTP
      
    // ASSERT
    const expectRecordsArray = [];
    // Build the expected records
    for (let i = 19; i >= 0; i--) {
      const record = {
        author: {
          id: databaseUser.id,
          firstname: databaseUser.firstname,
          lastname: databaseUser.lastname,
          email: databaseUser.email,
          created_at: databaseUser.created_at.toISOString(),
          updated_at: databaseUser.updated_at.toISOString()
        },
        tags: quizzes[i].tags,
        id: quizzes[i].id,
        title: quizzes[i].title,
        description: quizzes[i].description,
        author_id: quizzes[i].author_id,
        published_at: quizzes[i].published_at.toISOString(),
        updated_at: quizzes[i].updated_at.toISOString()
      };
      expectRecordsArray.push(record);    
    }
    assert.deepStrictEqual(body, expectRecordsArray);
  });
});

describe("[GET /quizzes/recent", () => {
  it("should return the 6 last quizzes", async () => {
    // ARRANGE
    // Add an user for quizzes
    const databaseUser = await prisma.user.create({ data: {
      firstname: "John", lastname: "Doe", email: "john@oclock.io", password: "1234"
    } });
    // Add 20 quizzes to test 6 last
    const quizzes = await generateQuizzes(databaseUser.id);
      
    // ACT
    const { data: body } = await adminRequester.get("/quizzes/recent"); // CALL HTTP
      
    // ASSERT
    const expectRecordsArray = [];
    // Build the expected records
    for (let i = 19; i > 13; i--) {
      const record = {
        author: {
          id: databaseUser.id,
          firstname: databaseUser.firstname,
          lastname: databaseUser.lastname,
          email: databaseUser.email,
          created_at: databaseUser.created_at.toISOString(),
          updated_at: databaseUser.updated_at.toISOString()
        },
        tags: quizzes[i].tags,
        id: quizzes[i].id,
        title: quizzes[i].title,
        description: quizzes[i].description,
        author_id: quizzes[i].author_id,
        published_at: quizzes[i].published_at.toISOString(),
        updated_at: quizzes[i].updated_at.toISOString()
      };
      expectRecordsArray.push(record);    
    }
    assert.deepStrictEqual(body, expectRecordsArray);
  });
});

describe("[GET] /quizzes/:id", () => {
  it("should return the requested quizz with his author", async () => {
    // ARRANGE
    const databaseUser = await prisma.user.create({ data: {
      firstname: "John", lastname: "Doe", email: "john@oclock.io", password: "1234"
    } });
    const databaseQuiz = await prisma.quiz.create({ data: 
      { 
        title: "test", 
        description: "test", 
        author_id: databaseUser.id,
        tags: {
          create: [
            {
              tag: {
                create: {
                  name: "Science-Fiction",
                }
              }
            }
          ]
        }
      },
    include: {
      tags: {
        select: {
          tag: {
            select: {
              id: true,
              name: true,
              parent: true,
              children: true
            }
          }
        }
      }
    }
    });

    // ACT
    const { data: body } = await adminRequester.get(`/quizzes/${databaseQuiz.id}`);

    // ASSERT
    assert.deepStrictEqual(body, {
      author: {
        id: databaseUser.id,
        firstname: databaseUser.firstname,
        lastname: databaseUser.lastname,
        email: databaseUser.email,
        created_at: databaseUser.created_at.toISOString(),
        updated_at: databaseUser.updated_at.toISOString()
      },
      tags: databaseQuiz.tags,
      id: databaseQuiz.id,
      title: databaseQuiz.title,
      description: databaseQuiz.description,
      author_id: databaseQuiz.author_id,
      published_at: databaseQuiz.published_at.toISOString(),
      updated_at: databaseQuiz.updated_at.toISOString()
    });
  });

  it("should return a 404 status when the requested quizz does not exist", async () => {
    // ARRANGE
    const QuizId = 42; 

    // ACT
    const { data: body, status } = await adminRequester.get(`/quizzes/${QuizId}`);

    // ASSERT
    assert.equal(status, 404);
    assert.equal(body.error, "Quiz not found");
    
  });

  it("should return a 422 status when the quiz id is not a positif number", async () => {
    // ARRANGE
    const QuizId = 'm'; 

    // ACT
    const { status } = await adminRequester.get(`/quizzes/${QuizId}`);

    // ASSERT
    assert.equal(status, 422);
  });

});
