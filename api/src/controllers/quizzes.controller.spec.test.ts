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
    const quizzes = await prisma.quiz.createManyAndReturn({ data: [
      { title: "test", description: "test", author_id: databaseUser.id},
      { title: "test 2", description: "test", author_id: databaseUser.id},
    ] });
      
    // ACT
    const { data: body } = await adminRequester.get("/quizzes?order=recent"); // CALL HTTP
      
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
        id: quizzes[0].id,
        title: quizzes[0].title,
        description: quizzes[0].description,
        author_id: quizzes[0].author_id,
        published_at: quizzes[0].published_at.toISOString(),
        updated_at: quizzes[0].updated_at.toISOString(),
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
        id: quizzes[1].id,
        title: quizzes[1].title,
        description: quizzes[1].description,
        author_id: quizzes[1].author_id,
        published_at: quizzes[1].published_at.toISOString(),
        updated_at: quizzes[1].updated_at.toISOString(),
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
    const quizzes = await prisma.quiz.createManyAndReturn({ data: [
      { title: "test", description: "test", author_id: databaseUser.id, published_at: '2025-11-20T14:36:25.532Z'},
      { title: "test 2", description: "test", author_id: databaseUser.id, published_at: '2025-11-20T14:38:25.532Z'},
      { title: "test 3", description: "test", author_id: databaseUser.id, published_at: '2025-11-20T14:40:25.532Z'}
    ] });
      
    // ACT
    const { data: body } = await adminRequester.get("/quizzes?order=recent"); // CALL HTTP
      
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
        id: quizzes[2].id,
        title: quizzes[2].title,
        description: quizzes[2].description,
        author_id: quizzes[2].author_id,
        published_at: quizzes[2].published_at.toISOString(),
        updated_at: quizzes[2].updated_at.toISOString(),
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
        id: quizzes[1].id,
        title: quizzes[1].title,
        description: quizzes[1].description,
        author_id: quizzes[1].author_id,
        published_at: quizzes[1].published_at.toISOString(),
        updated_at: quizzes[1].updated_at.toISOString(),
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
        id: quizzes[0].id,
        title: quizzes[0].title,
        description: quizzes[0].description,
        author_id: quizzes[0].author_id,
        published_at: quizzes[0].published_at.toISOString(),
        updated_at: quizzes[0].updated_at.toISOString(),
      }
    ]);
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
      { title: "test", description: "test", author_id: databaseUser.id}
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

describe("[DELETE] /levels/:id", () => {
  it("should return a 204 status when the requested level is deleted in database", async () => {
    // ARRANGE
    const databaseLevel = await prisma.level.create({ data: {
      name: "test"
    } });


    // ACT
    const { status } = await adminRequester.delete(`/levels/${databaseLevel.id}`);
    const level = await prisma.level.findUnique({
      where: { id: databaseLevel.id }
    });
    
    // ASSERT
    assert.equal(level, undefined);
    assert.equal(status, 204);
  });

  it("should return a 404 status when the requested level does not exist", async () => {
    // ARRANGE
    const levelId = 42; 

    // ACT
    const { status } = await adminRequester.delete(`/levels/${levelId}`);

    // ASSERT
    assert.equal(status, 404);
    
  });

  it("should return a 422 status when the level id is not a positif number", async () => {
    // ARRANGE
    const levelId = 'm'; 

    // ACT
    const { status } = await adminRequester.delete(`/levels/${levelId}`);

    // ASSERT
    assert.equal(status, 422);
  });

});


describe("[POST] /levels", () => {
  it("should save a level in database", async () => {
    // ARRANGE
    const body = { name: "Niveau à créer" };

    // ACT
    await adminRequester.post("/levels", body); // Appel API avec Axios

    // ASSERT
    const createdLevel = await prisma.level.findFirstOrThrow();
    assert.equal(createdLevel.name, body.name);
  });

  it("should return a 201 status with a created level", async () => {
    // ARRANGE
    const body = { name: "Niveau à créer" };

    // ACT
    const { data, status } = await adminRequester.post("/levels", body);

    // ASSERT
    assert.equal(status, 201);
    assert.ok(data.id); // Le level créé a bien un ID
    assert.ok(data.created_at);
    assert.ok(data.updated_at);
    assert.equal(data.name, body.name);
  });

  it("should return a 422 status when the name is not provided", async () => {
    // ARRANGE
    const body = { name: "" }; // Pas de nom !

    // ACT
    const { status } = await adminRequester.post("/levels", body);

    // ASSERT
    assert.equal(status, 422);
  });

  it("should return a 409 status when the name is already taken", async () => {
    // ARRANGE
    await prisma.level.create({ data: { name: "Déjà pris" } }); // - créer un level en BDD avec un nom fixé
    const body = { name: "Déjà pris" }; // - créer un body avec le même nom

    // ACT
    const { status } = await adminRequester.post("/levels", body);
    
    // ASSERT
    assert.equal(status, 409);
  });

  it("should return a 403 status when the requester is only a 'author' but not an 'admin'", async () => {
    // ARRANGE
    const body = { name: "Niveau à créer" };

    // ACT
    const { status } = await authorRequester.post("/levels", body);

    // ASSERT
    assert.equal(status, 403);
  });
});

describe("[PATCH] /levels/:id", () => {
  it("should update an existing level in database", async () => {
    // ARRANGE
    // - Il nous faut déjà un niveau dans la BDD
    const levelToUpdate = await prisma.level.create({ data: { name: "A mettre à jour" } });
    // - Il nous faut un body pour faire l'appel API
    const body = { name: "Nouveau nom du level" };

    // ACT
    // - Appel API
    await adminRequester.patch(`/levels/${levelToUpdate.id}`, body);

    // ASSERT
    // - Regarder dans la BDD si le niveau a été mis à jour
    const updatedLevel = await prisma.level.findUniqueOrThrow({ where: { id: levelToUpdate.id } });
    assert.equal(updatedLevel.id, levelToUpdate.id);
    assert.equal(updatedLevel.name, body.name);
    assert.notEqual(updatedLevel.updated_at, updatedLevel.created_at); // La date d'update a été mise à jour également
  });

  it("should return the updated level", async () => {
    // ARRANGE
    const levelToUpdate = await prisma.level.create({ data: { name: "A mettre à jour" } });
    const body = { name: "Nouveau nom du level" };

    // ACT
    const { status, data } = await adminRequester.patch(`/levels/${levelToUpdate.id}`, body);

    // ASSERT
    assert.equal(status, 200);
    assert.ok(data.id);
    assert.ok(data.created_at);
    assert.ok(data.updated_at);
    assert.equal(data.name, body.name);
  });

  it("should return a 404 when the requested level does not exist", async () => {
    // ARRANGE
    const unexistingLevelId = 42;
    const body = { name: "Nouveau nom" };

    // ACT
    const { status } = await adminRequester.patch(`/levels/${unexistingLevelId}`, body);

    // ASSERT
    assert.equal(status, 404);
  });

  it("should return a 409 if the target name is already taken", async () => {
    // ARRANGE
    const levelToUpdate = await prisma.level.create({ data: { name: "A mettre à jour" } });
    await prisma.level.create({ data: { name: "Déjà pris" } });
    const body = { name: "Déjà pris" };

    // ACT
    const { status } = await adminRequester.patch(`/levels/${levelToUpdate.id}`, body);
    
    // ASSERT
    assert.equal(status, 409);
  });

  // Stock le comportement initial de la fonction (pour pouvoir le remettre après)
  const prismaLevelUpdate = prisma.level.update;

  it("should return a 500 status if an database error occures", async () => {
    // ARRANGE
    // - modifier le comportement de la fonction prisma.level.update() pour qu'elle lève une erreur
    prisma.level.update = () => { throw new Error("Une erreur sauvage de base de données est apparue !"); };

    const levelToUpdate = await prisma.level.create({ data: { name: "A mettre à jour" } });
    const body = { name: "Nouveau nom du level" };

    // ACT
    const { status, data } = await adminRequester.patch(`/levels/${levelToUpdate.id}`, body);

    // ASSERT
    // - cette erreur renvoie bien une 500
    assert.equal(status, 500);
    assert.equal(data.error, "Unexpected server error");

    // CLEAN UP
    // - remettre le comportement initial de la fonction
    prisma.level.update = prismaLevelUpdate;
  });
});
