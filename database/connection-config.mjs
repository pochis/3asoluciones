export function getDatabaseConfig(env = process.env) {
  const required = ["DB_HOST", "DB_NAME", "DB_USER", "DB_PASSWORD"];
  const missing = required.filter((key) => env[key] === undefined || env[key].trim() === "");
  if (missing.length) throw new Error(`Faltan valores de conexión: ${missing.join(", ")}`);

  const port = Number(env.DB_PORT || 3306);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("DB_PORT debe ser un puerto válido entre 1 y 65535.");
  }

  const ca = env.DB_SSL_CA?.replace(/\\n/g, "\n").trim();
  const ssl = env.DB_SSL?.trim().toLowerCase() === "true"
    ? ca ? { ca } : {}
    : undefined;

  return {
    host: env.DB_HOST.trim(),
    port,
    database: env.DB_NAME.trim(),
    user: env.DB_USER.trim(),
    password: env.DB_PASSWORD,
    charset: "utf8mb4",
    ...(ssl ? { ssl } : {}),
  };
}

export function getDatabasePoolConfig(env = process.env) {
  return {
    ...getDatabaseConfig(env),
    waitForConnections: true,
    connectionLimit: 5,
    maxIdle: 2,
    idleTimeout: 60_000,
    queueLimit: 0,
  };
}

export function isDatabaseConfigured(env = process.env) {
  try {
    getDatabaseConfig(env);
    return true;
  } catch {
    return false;
  }
}
