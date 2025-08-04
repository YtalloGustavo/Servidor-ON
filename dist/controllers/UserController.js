"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.index = exports.store = void 0;
const User_1 = __importDefault(require("../models/User"));
const store = async (req, res) => {
    const { name, email, password, profile, campusId } = req.body;
    try {
        const user = await User_1.default.create({ name, email, password, profile, campusId });
        return res.status(201).json(user);
    }
    catch (err) {
        return res.status(400).json({ error: "Erro ao criar usuário", details: err });
    }
};
exports.store = store;
const index = async (req, res) => {
    try {
        const users = await User_1.default.findAll({ where: { campusId: req.campusId } });
        return res.json(users);
    }
    catch (err) {
        return res.status(500).json({ error: "Erro ao buscar usuários" });
    }
};
exports.index = index;
