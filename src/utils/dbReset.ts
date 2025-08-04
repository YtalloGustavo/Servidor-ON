// backend/src/utils/dbReset.ts
import sequelize from "../config/database";

(async () => {
  try {
    await sequelize.sync({ force: true });
    console.log("✅ Banco sincronizado com sucesso.");
    process.exit(0);
  } catch (error) {
    console.error("❌ Erro ao sincronizar banco:", error);
    process.exit(1);
  }
})();
