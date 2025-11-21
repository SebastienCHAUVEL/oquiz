import express from "express";
import cors from "cors";
import { config } from "../config.ts";
import { router as apiRouter } from "./routers/index.router.ts";
import { globalErrorHandler } from "./middlewares/global-error-handler.middleware.ts";
import cookieParser from "cookie-parser";
import { xssSanitizer } from "./middlewares/xss-sanitizer.middleware.ts";
import { helmetMiddleware } from "./middlewares/helmet.middleware.ts";

// Create Express app
export const app = express();

// Autoriser les CORS (Cross-Origin Requests)
app.use(cors({ origin: config.allowedOrigin }));

// Body parser
app.use(express.json()); // parse body de type `application/json` // prend le "body de la requête" et ça l'ajoute à "req.body" (dé-serialization)``

// Cookie parser
app.use(cookieParser());

// XSS protection
app.use(xssSanitizer);

// Helmet protection
app.use(helmetMiddleware);

// Configuration
app.use("/api", apiRouter);

// Global error handler
// (Middleware d'erreur => c'est le dernier)
// Cette fonction va s'appeler toute seule lorsqu'une erreur est levé dans un controlleur
app.use(globalErrorHandler);

// On sépare l'index afin :
// - définir l'app (app.ts)
// - lancer les serveurs (index.ts (prod/dev) et global-setup.ts (test))
