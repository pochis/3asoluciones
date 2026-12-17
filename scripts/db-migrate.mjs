import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import mysql from "mysql2/promise";
import { getDatabaseConfig } from "../database/connection-config.mjs";

const connection = await mysql.createConnection(getDatabaseConfig());

try {
  await connection.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version VARCHAR(255) NOT NULL PRIMARY KEY,
      applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  const migrationsDirectory = join(process.cwd(), "database", "migrations");
  const files = (await readdir(migrationsDirectory))
    .filter((file) => file.endsWith(".sql"))
    .sort();

  for (const version of files) {
    const [existing] = await connection.execute(
      "SELECT version FROM schema_migrations WHERE version = ? LIMIT 1",
      [version],
    );
    if (existing.length) {
      console.log(`Ya aplicada: ${version}`);
      continue;
    }

    const sql = await readFile(join(migrationsDirectory, version), "utf8");
    await connection.query(sql);
    await connection.execute("INSERT INTO schema_migrations (version) VALUES (?)", [version]);
    console.log(`Aplicada: ${version}`);
  }

  console.log("Migraciones completadas.");
} finally {
  await connection.end();
}
