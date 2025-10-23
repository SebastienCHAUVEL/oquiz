import { Router } from "express";
import * as tagsController from "../controllers/tags.controller.ts";
import { checkRoles } from "../middlewares/check-roles.middleware.ts";

export const router = Router();

router.get("/tags", checkRoles(["member", "author", "admin"]), tagsController.getAllTags);
