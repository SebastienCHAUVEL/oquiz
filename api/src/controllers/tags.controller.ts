import type { Request, Response } from "express";
import { prisma } from "../models/index.ts";
import z from "zod";
import { parseIdFromParams } from "./utils.ts";
import { NotFoundError } from "../lib/errors.ts";


export async function getAllTags(req: Request, res: Response) {
  // BONUS : on améliore la route avec (quelques) query params :
  // GET /api/tags  ?limit=10  &page=2  &author_id=1  &order=name:asc  

  // Query params validation and default values
  const { page, limit, order, author_id } = await z.object({
    limit: z.coerce.number().int().min(1).optional().default(20),
    page: z.coerce.number().int().min(1).optional().default(1),
    author_id: z.coerce.number().int().min(1).optional(),
    order: z.enum(["name:asc", "name:desc"]).default("name:asc").optional(),
  }).parseAsync(req.query);

  // Get tags from database
  const tags = await prisma.tag.findMany({
    ...(author_id && { where: { author_id } }),
    ...(page && { skip: (page - 1) * limit }),
    ...(limit && { take: limit }),
    orderBy: [
      (order === "name:asc") ? { name: "asc" } : {},
      (order === "name:desc") ? { name: "desc" } : {},
    ]
  });

  // Respond to client
  res.json(tags);
}

export async function getOneTag(req: Request, res: Response) {
  // Get ID from params
  const tagId = await parseIdFromParams(req.params.id);

  // Query database
  const tag = await prisma.tag.findUnique({
    where: { id: tagId },
    include: {
      author: { select: { id: true, firstname: true, lastname: true } },
      parent_tag: true,
      children_tags: true
    }
  });

  if (! tag) { throw new NotFoundError("Tag not found"); }

  // Respond to client
  res.json(tag);
}