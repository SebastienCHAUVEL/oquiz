import { describe, it } from "node:test";

describe("[POST] /auth/register", () => {
  it("should register the user in database", async () => {});

  it("should return the user (without its password)", async () => {});
  
  it("should return a 409 if the email is already taken", async () => {});

  it("should hash the password in database", async () => {});

  it("should return a 422 when the provided password is too short", async () => {});
});
