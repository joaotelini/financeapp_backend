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

  const result = await pool.query(
    "INSERT INTO categories (id, name, user_id, created_at) VALUES($1, $2, $3, $4)",
    [id, name, userId, createdAt],
  );

  if (result.rowCount === 0) {
    return false;
  }

  return {
    id,
    name,
    userId,
    createdAt,
  };
};

export const getAllCategoriesFromUser = async (userId: string) => {
  const result = await pool.query(
    "SELECT id, name, user_id, created_at FROM categories WHERE user_id = $1",
    [userId],
  );

  return result.rows;
};
