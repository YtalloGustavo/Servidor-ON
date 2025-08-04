import { Request, Response } from "express";
import AuthUserService from "../services/AuthUserService";

export const login = async (req: Request, res: Response): Promise<Response> => {
  const { email, password } = req.body;
  const { token, user } = await AuthUserService({ email, password });
  return res.json({ token, user });
};