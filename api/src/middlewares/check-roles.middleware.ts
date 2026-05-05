import type { Request, Response, NextFunction } from "express";
import { decodeJWT, extractAccessTokenFromRequest } from "../lib/auth.ts";
import type { Role } from "../models/index.ts";
import { ForbiddenError } from "../lib/errors.ts";

export function checkRoles(roles: Role[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    // Check that the request provides a JWT and that its role is one of the allowed `roles`
    const accessToken = extractAccessTokenFromRequest(req);

    // Decode and validate the access token
    const { userId, userRole } = decodeJWT(accessToken);

    // Attach the role and userId to `req` so downstream controllers can use them
    req.userId = userId;
    req.userRole = userRole;

    // Check the user's role
    if (! roles.includes(userRole)) {
      throw new ForbiddenError(`Forbidden access for user with role: ${userRole}`);
    }

    // Otherwise let the request through
    next();
  };
}
