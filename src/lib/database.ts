import mysql, { type Pool } from "mysql2/promise";
import { getDatabasePoolConfig, isDatabaseConfigured } from "../../database/connection-config.mjs";

export { isDatabaseConfigured };

type DatabaseGlobals = typeof globalThis & {
  threeASqlPool?: Pool;
};

const globals = globalThis as DatabaseGlobals;

export function getDatabase() {
  if (!isDatabaseConfigured()) {
    throw new Error("La base de datos aún no está configurada.");
  }

  if (!globals.threeASqlPool) {
    globals.threeASqlPool = mysql.createPool(getDatabasePoolConfig());
  }

  return globals.threeASqlPool;
}

