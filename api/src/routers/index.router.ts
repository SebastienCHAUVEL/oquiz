import { Router } from "express";
import { healthCheck } from "../controllers/main.controller.ts";
import { router as usersRouter } from "./users.router.ts";

export const router = Router();

router.get("/health", healthCheck);

// Brancher les différents routeurs
router.use(usersRouter);
