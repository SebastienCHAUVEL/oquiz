import path from "node:path";
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from 'swagger-ui-express';

import { Router } from "express";
import { healthCheck } from "../controllers/main.controller.ts";
import { router as authRouter } from "./auth.router.ts";
import { router as usersRouter } from "./users.router.ts";
import { router as levelsRouter } from "./levels.router.ts";
import { router as tagsRouter } from "./tags.router.ts";

export const router = Router();

router.get("/health", healthCheck);

// Documentation swagger
router.use('/docs', swaggerUi.serve, swaggerUi.setup(buildSwaggerSpec()));

// Brancher les différents routeurs
router.use(authRouter);
router.use(usersRouter);
router.use(levelsRouter);
router.use(tagsRouter);


function buildSwaggerSpec() {
  return swaggerJsdoc({
    definition: {
      info: {
        title: 'Oquiz',
        version: '1.0.0',
      },
      basePath: "/api"
    },
    apis: [path.join(import.meta.dirname, '*.router.ts')]
  });
}
