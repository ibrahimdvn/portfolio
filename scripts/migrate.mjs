import { initializeDatabase, getDb } from "../db/database.mjs";

try {
  await initializeDatabase();
  console.log("PostgreSQL bağlantısı kuruldu ve bekleyen migration'lar uygulandı.");
} catch (error) {
  console.error("Migration başarısız:", error.code || error.name || "Error");
  process.exitCode = 1;
} finally {
  await getDb().pool.end();
}
