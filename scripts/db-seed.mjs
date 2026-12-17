import { timingSafeEqual } from "node:crypto";
import mysql from "mysql2/promise";
import { getDatabaseConfig } from "../database/connection-config.mjs";
import { hashPassword } from "../src/lib/passwords.mjs";

const adminEmail = "andresa58@gmail.com";
const contactEmailSetting = "contact_email";

async function readHidden(prompt) {
  if (!process.stdin.isTTY || typeof process.stdin.setRawMode !== "function") {
    throw new Error("Ejecuta el seed directamente en una terminal interactiva para introducir la contraseña.");
  }

  return new Promise((resolve, reject) => {
    const input = process.stdin;
    let value = "";
    process.stdout.write(prompt);
    input.setRawMode(true);
    input.resume();

    const finish = (error) => {
      input.removeListener("data", onData);
      input.setRawMode(false);
      input.pause();
      process.stdout.write("\n");
      if (error) reject(error);
      else resolve(value);
    };

    const onData = (chunk) => {
      for (const character of chunk.toString("utf8")) {
        if (character === "\u0003") return finish(new Error("Seed cancelado."));
        if (character === "\r" || character === "\n") return finish();
        if (character === "\u007f" || character === "\b") value = value.slice(0, -1);
        else if (character >= " ") value += character;
      }
    };

    input.on("data", onData);
  });
}

const connection = await mysql.createConnection(getDatabaseConfig());

try {
  const [migrationTable] = await connection.query("SHOW TABLES LIKE 'schema_migrations'");
  if (!migrationTable.length) {
    throw new Error("No encuentro las migraciones. Ejecuta primero npm run db:migrate.");
  }

  const [rows] = await connection.execute(
    "SELECT id, email FROM admin_users WHERE id = 1 LIMIT 1",
  );
  const resetPassword = process.argv.includes("--reset-password");

  if (rows.length && !resetPassword && rows[0].email !== adminEmail) {
    throw new Error("Ya existe otro correo de administrador. Revisa el usuario antes de volver a ejecutar el seed.");
  }

  if (rows.length && !resetPassword) {
    console.log(`El administrador ${adminEmail} ya fue inicializado; la contraseña no cambió.`);
  } else {
    const password = await readHidden(`Contraseña inicial para ${adminEmail} (mínimo 12 caracteres): `);
    const confirmation = await readHidden("Repite la contraseña: ");
    if (password.length < 12) throw new Error("La contraseña debe tener al menos 12 caracteres.");
    const passwordBytes = Buffer.from(password);
    const confirmationBytes = Buffer.from(confirmation);
    if (
      passwordBytes.length !== confirmationBytes.length ||
      !timingSafeEqual(passwordBytes, confirmationBytes)
    ) {
      throw new Error("Las contraseñas no coinciden.");
    }

    const passwordHash = await hashPassword(password);
    await connection.execute(
      `INSERT INTO admin_users (id, email, password_hash) VALUES (1, ?, ?)
       ON DUPLICATE KEY UPDATE email = VALUES(email), password_hash = VALUES(password_hash)`,
      [adminEmail, passwordHash],
    );
    console.log(`Administrador inicial configurado: ${adminEmail}`);
  }

  await connection.execute(
    `INSERT INTO site_settings (setting_key, setting_value) VALUES (?, ?)
     ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
    [contactEmailSetting, adminEmail],
  );
  console.log(`Correo de contacto configurado: ${adminEmail}`);
} finally {
  await connection.end();
}
