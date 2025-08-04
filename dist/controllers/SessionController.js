"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = void 0;
const AuthUserService_1 = __importDefault(require("../services/AuthUserService"));
const login = async (req, res) => {
    const { email, password } = req.body;
    const { token, user } = await (0, AuthUserService_1.default)({ email, password });
    return res.json({ token, user });
};
exports.login = login;
