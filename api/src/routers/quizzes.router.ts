import { Router } from "express";
import { getAllQuizzes, GetRecentQuizzes } from "../controllers/quizzes.controller.ts";
import { checkRoles } from "../middlewares/check-roles.middleware.ts";

export const router = Router();

router.get("/quizzes", checkRoles(["member", "author", "admin"]), getAllQuizzes);
router.get("/quizzes/recent", GetRecentQuizzes);
