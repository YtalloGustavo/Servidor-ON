// backend/src/middlewares/isAuthenticated.ts
import { Request, Response, NextFunction } from "express";
import * as jwt from "jsonwebtoken";

export interface AuthenticatedRequest extends Request {
  userId?: number;
  profile?: string;
  campusId?: number;
}

export const isAuthenticated = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Token não fornecido" });
  }

  const [, token] = authHeader.split(" ");

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret") as {
      id: number;
      profile: string;
      campusId: number;
    };

    req.userId = decoded.id;
    req.profile = decoded.profile;
    req.campusId = decoded.campusId;

    return next();
  } catch (err) {
    return res.status(401).json({ error: "Token inválido" });
  }
};
