import { describe, it } from "node:test";
import { prisma } from "../models/index.ts";
import assert from "node:assert";

const apiBaseUrl = `http://localhost:${process.env.PORT}/api`;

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
    const httpResponse = await fetch(`${apiBaseUrl}/levels`); // CALL HTTP
    const body = await httpResponse.json();
      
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
