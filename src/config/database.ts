import { Sequelize } from "sequelize-typescript";
import dotenv from "dotenv";
import path from "path";

dotenv.config();

const sequelize = new Sequelize({
  dialect: "mariadb",
  host: process.env.DB_HOST || "localhost",
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "strongpassword",
  database: process.env.DB_NAME || "servidor_on",
  logging: false,
  models: [path.resolve(__dirname, "..", "models")]
});

export default sequelize;