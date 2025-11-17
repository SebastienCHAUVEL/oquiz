import { describe, it } from "node:test";
import { prisma } from "../models/index.ts";
import assert from "node:assert";
import { httpRequester } from "../../test/index.ts";

describe("[GET] /levels", () => {
  it("should return all levels", async () => {
    // ARRANGE
    // --> créer 2 niveaux
    const levels = await prisma.level.createManyAndReturn({ data: [
      { name: "Niveau 1"},
      { name: "Niveau 2"}
    ] });
      
    // ACT
    // --> faire l'appel de la route
    const { data: body } = await httpRequester("/levels"); // CALL HTTP
      
    // ASSERT
    // --> Vérifier que la réponse contient 2 niveaux
    assert.deepStrictEqual(body, [
      {
        id: levels[0].id,
        name: levels[0].name,
        created_at: levels[0].created_at.toISOString(),
        updated_at: levels[0].updated_at.toISOString(),
      },
      {
        id: levels[1].id,
        name: levels[1].name,
        created_at: levels[1].created_at.toISOString(),
        updated_at: levels[1].updated_at.toISOString(),
      }
    ]);
  });
});

describe("[POST] /levels", () => {
  it("should save a level in database", async () => {
    // ARRANGE
    const body = { name: "Niveau à créer" };

    // ACT
    await httpRequester.post("/levels", body); // Appel API avec Axios

    // ASSERT
    const createdLevel = await prisma.level.findFirstOrThrow();
    assert.equal(createdLevel.name, body.name);
  });

  it("should return a 201 status with a created level", async () => {
    // ARRANGE
    const body = { name: "Niveau à créer" };

    // ACT
    const { data, status } = await httpRequester.post("/levels", body);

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
    const { status } = await httpRequester.post("/levels", body);

    // ASSERT
    assert.equal(status, 422);
  });

  it("should return a 409 status when the name is already taken", async () => {
    // ARRANGE
    await prisma.level.create({ data: { name: "Déjà pris" } }); // - créer un level en BDD avec un nom fixé
    const body = { name: "Déjà pris" }; // - créer un body avec le même nom

    // ACT
    const { status } = await httpRequester.post("/levels", body);
    
    // ASSERT
    assert.equal(status, 409);
  });
});

describe("[PATCH] /levels/:id", () => {
  it("should update an existing level in database", async () => {});

  it("should return the updated level", async () => {});

  it("should return a 404 when the requested level does not exist", async () => {});

  it("should return a 409 if the target name is already taken", async () => {});

  it.skip("should return a 500 status if an database error occures", async () => {}); // TODO: on verra ça en bonus s'il nous reste du temps en fin de journée
});
