import { Router } from "express";
import rateLimit from "express-rate-limit";
import { registerUser, loginUser, getAuthenticatedUser, refreshAccessToken, logoutUser } from "../controllers/auth.controller.ts";
import { checkRoles } from "../middlewares/check-roles.middleware.ts";

export const router = Router();

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 10                  // Limit each IP to 10 requests per `window` (here, per minute)
});

router.post("/auth/register", registerUser);
router.post("/auth/login", limiter, loginUser);
router.post("/auth/refresh", refreshAccessToken);
router.get("/auth/me", checkRoles(["member", "author", "admin"]), getAuthenticatedUser);
router.post("/auth/logout", checkRoles(["member", "author", "admin"]), logoutUser);
