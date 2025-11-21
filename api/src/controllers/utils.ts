import z from "zod";

export async function parseIdFromParams(id: unknown) {
  const idSchema = z
    .coerce  // permet de transformer STRING -> NUMBER
    .number("The ID parameter should be a valid integer")
    .int()
    .min(1);

  return idSchema.parseAsync(id); // Si la validation fail, elle est transmise au global error handler (422)
  // Note : "parseAsync" ici pour ne pas bloquer l'event loop : https://www.youtube.com/watch?v=8aGhZQkoFbQ
}
