import { describe, it } from "node:test";
import assert from "node:assert";
import argon2 from "argon2";
import { httpRequester } from "../../test/index.ts";
import { prisma } from "../models/index.ts";

describe("[Security] SQL injection on /auth/login", () => {
  it("does not bypass authentication with a classic SQLi payload in email", async () => {
    // ARRANGE — la BDD est vide, aucun user
    const body = {
      email: "admin@oclock.io' OR '1'='1",
      password: "anything"
    };

    // ACT
    const { status, data } = await httpRequester.post("/auth/login", body);

    // ASSERT — Prisma utilise des requêtes paramétrées : aucun user trouvé → 401
    assert.equal(status, 401);
    assert.equal(data.error, "Wrong credentials email/password");
  });

  it("does not bypass authentication with a UNION-based SQLi payload", async () => {
    // ARRANGE 
    await prisma.user.create({
      data: {
        firstname: "Admin",
        lastname: "Real",
        email: "admin@oclock.io",
        password: await argon2.hash("RealP4$$word!")
      }
    });
    const body = {
      email: "x' UNION SELECT * FROM \"user\" --",
      password: "anything"
    };

    // ACT
    const { status } = await httpRequester.post("/auth/login", body);

    // ASSERT 
    assert.equal(status, 401);
  });
});

describe("[Security] XSS on /auth/register", () => {
  it("stores XSS payload as-is in firstname (no execution server-side)", async () => {
    // ARRANGE
    const xssPayload = "<script>alert('xss')</script>";
    const body = {
      firstname: xssPayload,
      lastname: "Test",
      email: "xss@oclock.io",
      password: "P4$$Word!"
    };

    // ACT
    const { status, data } = await httpRequester.post("/auth/register", body);

    // ASSERT — la validation Zod accepte n'importe quelle string non vide,
    // le payload est stocké tel quel ; c'est à la couche d'affichage (front)
    // d'échapper. Le serveur ne l'exécute pas.
    assert.equal(status, 201);
    assert.equal(data.firstname, xssPayload);
    // Le mot de passe n'est jamais exposé dans la réponse
    assert.equal(data.password, undefined);
    // Et il est bien hashé en BDD
    const dbUser = await prisma.user.findFirstOrThrow({ where: { email: body.email } });
    assert.match(dbUser.password, /^\$argon2/);
  });
});

describe("[Security] Account enumeration on /auth/login", () => {
  it("returns the same error for an unknown email and a wrong password", async () => {
    // ARRANGE — un user existe avec un mot de passe connu
    await prisma.user.create({
      data: {
        firstname: "John",
        lastname: "Doe",
        email: "john@oclock.io",
        password: await argon2.hash("RightP4$$word!")
      }
    });

    // ACT 1 — email inconnu
    const respUnknownEmail = await httpRequester.post("/auth/login", {
      email: "unknown@oclock.io",
      password: "WhateverP4$$!"
    });

    // ACT 2 — email connu mais mauvais mot de passe
    const respWrongPassword = await httpRequester.post("/auth/login", {
      email: "john@oclock.io",
      password: "WrongP4$$word!"
    });

    // ASSERT — même statut, même message, pas de fuite d'information
    assert.equal(respUnknownEmail.status, 401);
    assert.equal(respWrongPassword.status, 401);
    assert.equal(respUnknownEmail.data.error, respWrongPassword.data.error);
  });
});

describe("[Security] Password hashing on /auth/register", () => {
  it("never stores the password in clear text", async () => {
    // ARRANGE
    const clearPassword = "ClearP4$$word!";
    const body = {
      firstname: "Clear",
      lastname: "Test",
      email: "clear@oclock.io",
      password: clearPassword
    };

    // ACT
    await httpRequester.post("/auth/register", body);

    // ASSERT
    const dbUser = await prisma.user.findFirstOrThrow({ where: { email: body.email } });
    assert.notEqual(dbUser.password, clearPassword);
    assert.match(dbUser.password, /^\$argon2(id|i|d)\$/);
  });
});
