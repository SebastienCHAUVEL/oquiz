import { Router } from "express";
import { checkRoles } from "../middlewares/check-roles.middleware.ts";
import { getAllTags } from "../controllers/tags.controller.ts";

export const router = Router();

router.get("/tags", checkRoles(["member", "author", "admin"]), getAllTags);