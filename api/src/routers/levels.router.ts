import { Router } from "express";
import { getAllLevels } from "../controllers/levels.controller.ts";

export const router = Router();

router.get("/levels", getAllLevels);
