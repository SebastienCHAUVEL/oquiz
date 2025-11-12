import { Router } from "express";
import { getAllUsers, getOneUser} from "../controllers/users.controller.ts";

export const router = Router();

router.get("/users", getAllUsers);
router.get("/users/:id", getOneUser);