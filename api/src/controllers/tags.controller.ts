import type { Request, Response } from "express";
import z from "zod";
import { prisma } from "../models/index.ts";
import { NotFoundError } from "../lib/errors.ts";

export async function getAllTags(req: Request, res: Response) {
  res.json({});
}