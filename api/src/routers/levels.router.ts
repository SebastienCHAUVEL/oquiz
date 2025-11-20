import { Router } from "express";
import { getAllLevels, getOneLevel, deleteOneLevel, createLevel, updateLevel } from "../controllers/levels.controller.ts";
import { checkRoles } from "../middlewares/check-roles.middleware.ts";

export const router = Router();

router.get("/levels", checkRoles(["member", "author", "admin"]), getAllLevels);
router.post("/levels", checkRoles(["admin"]), createLevel);
router.patch("/levels/:id", checkRoles(["admin"]), updateLevel);
router.get("/levels/:id", checkRoles(["member", "author", "admin"]), getOneLevel);
router.delete("/levels/:id", checkRoles(["admin"]), deleteOneLevel);
