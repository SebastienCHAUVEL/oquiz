import { Router } from "express";
import { registerUser, loginUser, getAuthenticatedUser, refreshAccessToken, logoutUser } from "../controllers/auth.controller.ts";

export const router = Router();

router.post("/auth/register", registerUser);
router.post("/auth/login", loginUser);
router.post("/auth/refresh", refreshAccessToken);
router.get("/auth/me", getAuthenticatedUser);
router.post("/auth/logout", logoutUser);
