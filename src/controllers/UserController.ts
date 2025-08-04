// backend/src/controllers/UserController.ts
import { Request, Response } from "express";
import User from "../models/User";
import { AuthenticatedRequest } from "../middlewares/isAuthenticated";

export const store = async (req: Request, res: Response): Promise<Response> => {
  const { name, email, password, profile, campusId } = req.body;

  try {
    const user = await User.create({ name, email, password, profile, campusId });
    return res.status(201).json(user);
  } catch (err) {
    return res.status(400).json({ error: "Erro ao criar usuário", details: err });
  }
};

export const index = async (req: AuthenticatedRequest, res: Response): Promise<Response> => {
  try {
    const users = await User.findAll({ where: { campusId: req.campusId } });
    return res.json(users);
  } catch (err) {
    return res.status(500).json({ error: "Erro ao buscar usuários" });
  }
};
