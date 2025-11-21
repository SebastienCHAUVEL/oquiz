import { Router } from "express";
import { getAllQuizzes, GetRecentQuizzes, getOneQuiz } from "../controllers/quizzes.controller.ts";
import { checkRoles } from "../middlewares/check-roles.middleware.ts";

export const router = Router();

router.get("/quizzes", checkRoles(["member", "author", "admin"]), getAllQuizzes);
router.get("/quizzes/recent", GetRecentQuizzes);
router.get("/quizzes/:id", getOneQuiz);
// TODO: GET	/quizzes/:id/questions
