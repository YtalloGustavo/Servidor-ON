import { Router } from "express";
import { login } from "../controllers/SessionController";

const routes = Router();

routes.post("/sessions", login);

export default routes;