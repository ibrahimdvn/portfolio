import { spawnSync } from "node:child_process";
import { getDb, initializeDatabase } from "../db/database.mjs";

try {
  const result = spawnSync("docker", ["compose", "up", "-d", "--wait", "postgres"], { stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`Docker Compose çıkış kodu: ${result.status}`);
  await initializeDatabase();
  console.log("PostgreSQL hazır; migration'lar uygulandı.");
} catch (error) {
  console.error("Veritabanı kurulamadı:", error.code || error.message || "Error");
  process.exitCode = 1;
} finally {
  await getDb().pool.end();
}
