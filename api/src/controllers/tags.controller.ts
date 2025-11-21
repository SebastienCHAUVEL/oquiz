import type { Request, Response } from "express";
import z from "zod";
import { prisma } from "../models/index.ts";
import { NotFoundError } from "../lib/errors.ts";

export async function getAllTags(req: Request, res: Response) {
  const tags = await prisma.tag.findMany({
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
  res.json(tags);
}