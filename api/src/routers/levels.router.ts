import { Router } from "express";
import { getAllLevels, createLevel, updateLevel } from "../controllers/levels.controller.ts";

export const router = Router();

router.get("/levels", getAllLevels);
router.post("/levels", createLevel);
router.patch("/levels/:id", updateLevel);