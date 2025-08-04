// backend/src/routes/userRoutes.ts
import { Router } from "express";
import { store, index } from "../controllers/UserController";
import { isAuthenticated } from "../middlewares/isAuthenticated";
import { isAdmin } from "../middlewares/isAdmin";

const userRoutes = Router();

userRoutes.post("/users", isAuthenticated, isAdmin, store);
userRoutes.get("/users", isAuthenticated, index);

export default userRoutes;
