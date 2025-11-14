import { describe, it } from "node:test";
import { isComplexPassword } from "./utils.ts";
import assert from "node:assert";

// GROUPEMENT DE TESTS
describe("isComplexPassword", () => {

  // UN TEST UNITAIRE
  it("should return false when the password is too short", () => {
    // ARRANGE (mise en place des données utiles pour le test, préparation)
    const password = "T0to!";
  
    // ACT (exécution de la fonction que l'on souhaite tester)
    const result = isComplexPassword(password);
  
    // ASSERT (vérification du comportement)
    assert.equal(result, false);
  });

});

