"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAdmin = void 0;
const isAdmin = (req, res, next) => {
    if (req.profile !== "admin") {
        return res.status(403).json({ error: "Acesso restrito a administradores." });
    }
    return next();
};
exports.isAdmin = isAdmin;
