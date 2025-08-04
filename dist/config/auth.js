"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config = {
    secret: process.env.JWT_SECRET || "secret",
    expiresIn: "7d"
};
exports.default = config;
