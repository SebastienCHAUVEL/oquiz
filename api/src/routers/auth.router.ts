import { Router } from "express";
import { registerUser, loginUser } from "../controllers/auth.controller.ts";

export const router = Router();

router.post("/auth/register", registerUser);
router.post("/auth/login", loginUser);