import axios from "axios";
import { config } from "../config.ts";
import type { User } from "../prisma/generated/prisma/client.ts";

export const httpRequester = axios.create({
  baseURL: `http://localhost:${config.port}/api`,
  validateStatus: () => true // Faire en sorte que l'instance AXIOS ne lève pas d'erreur quand on a une 4XX ou une 5XX mais simplement la renvoie
});


// Utilitaire pour fabriquer un faux utilisateur
let fakeUserId = 0;
export function generateFakeUser(user?: Partial<User>): User {
  fakeUserId++;
  return {
    id: fakeUserId,
    firstname: "firstname",
    lastname: "lastname",
    email: `user${fakeUserId}@oclock.io`,
    password: "P4$$Mundo",
    created_at: new Date(),
    updated_at: new Date(),
    ...user
  };
}
