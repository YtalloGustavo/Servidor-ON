// backend/src/middlewares/isAdmin.ts
import { Response, NextFunction } from "express";
import { AuthenticatedRequest } from "./isAuthenticated";

export const isAdmin = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  if (req.profile !== "admin") {
    return res.status(403).json({ error: "Acesso restrito a administradores." });
  }

  return next();
};
