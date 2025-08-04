"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const SessionController_1 = require("../controllers/SessionController");
const routes = (0, express_1.Router)();
routes.post("/sessions", SessionController_1.login);
exports.default = routes;
