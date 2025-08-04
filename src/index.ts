// backend/src/index.ts
import express from "express";
import routes from "./routes";
import "./config/database";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(express.json());
app.use(routes);

// Importa rotas adicionais
import userRoutes from "./routes/userRoutes";
app.use(userRoutes);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
