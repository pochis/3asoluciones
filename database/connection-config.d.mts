export type DatabaseEnvironment = Record<string, string | undefined>;

export type DatabaseConfig = {
  host: string;
  port: number;
  database: string;
  user: string;
  password: string;
  charset: string;
};

export type DatabasePoolConfig = DatabaseConfig & {
  waitForConnections: boolean;
  connectionLimit: number;
  maxIdle: number;
  idleTimeout: number;
  queueLimit: number;
};

export function getDatabaseConfig(env?: DatabaseEnvironment): DatabaseConfig;
export function getDatabasePoolConfig(env?: DatabaseEnvironment): DatabasePoolConfig;
export function isDatabaseConfigured(env?: DatabaseEnvironment): boolean;
