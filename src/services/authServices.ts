import pool from "../database/connection";
import type { LoginType, SignupType } from "../schemas/authSchema";

export const createUser = async (user: SignupType) => {
  const id = crypto.randomUUID();
  const hash = await Bun.password.hash(user.password, {
    algorithm: "argon2id",
  });
  const createdAt = new Date();

  const result = await pool.query(
    "INSERT INTO users (id, name, email, password, created_at) VALUES ($1, $2, $3, $4, $5)",
    [id, user.name, user.email, hash, createdAt],
  );

  if (result.rowCount === 0) {
    return false;
  }

  return { id, name: user.name, email: user.email };
};

export const loginUser = async (user: LoginType) => {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    user.email,
  ]);

  if (!result.rows.length) {
    return null;
  }

  const dbUser = result.rows[0];

  const isValidPass = await Bun.password.verify(user.password, dbUser.password);

  if (!isValidPass) {
    return null;
  }

  return { id: dbUser.id, name: dbUser.name, email: dbUser.email };
};
