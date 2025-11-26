import pool from "../database/connection";

interface CreateCategoryServiceParams {
  name: string;
  userId: string;
}

export const createCategoryService = async ({
  name,
  userId,
}: CreateCategoryServiceParams) => {
  const id = crypto.randomUUID();
  const createdAt = new Date();

  await pool.query(
    "INSERT INTO categories (id, name, user_id, created_at) VALUES($1, $2, $3, $4)",
    [id, name, userId, createdAt],
  );

  return { id, name, userId, createdAt };
};
