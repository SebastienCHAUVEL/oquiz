import { Router } from "express";
import { getAllLevels, createLevel, updateLevel, getOneLevel, deleteLevel } from "../controllers/levels.controller.ts";
import { checkRoles } from "../middlewares/check-roles.middleware.ts";

export const router = Router();

/**
 * @openapi
 * "/levels":
 *   get:
 *     tags:
 *      - "Levels"
 *     description: "Return all levels"
 *     responses:
 *       200:
 *         description: "An array of Level objects"
 *         schema:
 *           type: "array"
 *           items:
 *             $ref: "#/definitions/Level"
*/
router.get("/levels", checkRoles(["member", "author", "admin"]), getAllLevels);

router.get("/levels/:id", checkRoles(["member", "author", "admin"]), getOneLevel);

router.post("/levels", checkRoles(["admin"]), createLevel);

router.patch("/levels/:id", checkRoles(["admin"]), updateLevel);

router.delete("/levels/:id", checkRoles(["admin"]), deleteLevel);



/** 
 * @openapi
 * definitions:
 *  Level:
 *    type: "object"
 *    properties:
 *      id:
 *        type: "number"
 *        example: 1
 *      name:
 *        type: "string"
 *        example: "Titre du niveau"
 *      created_at:
 *        type: "string"
 *        format: "date-time"
 *        example: "2022-01-01T12:00:00.000Z"
 *      updated_at:
 *        type: "string"
 *        format: "date-time"
 *        example: "2022-01-01T12:00:00.000Z"
*/
