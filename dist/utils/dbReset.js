"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// backend/src/utils/dbReset.ts
const database_1 = __importDefault(require("../config/database"));
(async () => {
    try {
        await database_1.default.sync({ force: true });
        console.log("✅ Banco sincronizado com sucesso.");
        process.exit(0);
    }
    catch (error) {
        console.error("❌ Erro ao sincronizar banco:", error);
        process.exit(1);
    }
})();
