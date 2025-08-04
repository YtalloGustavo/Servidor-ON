"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// backend/src/routes/userRoutes.ts
const express_1 = require("express");
const UserController_1 = require("../controllers/UserController");
const isAuthenticated_1 = require("../middlewares/isAuthenticated");
const isAdmin_1 = require("../middlewares/isAdmin");
const userRoutes = (0, express_1.Router)();
userRoutes.post("/users", isAuthenticated_1.isAuthenticated, isAdmin_1.isAdmin, UserController_1.store);
userRoutes.get("/users", isAuthenticated_1.isAuthenticated, UserController_1.index);
exports.default = userRoutes;
