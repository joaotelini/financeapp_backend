import pool from "../database/connection";
import type { CreateTransaction } from "../schemas/transactionsSchema";

export const createTransactionService = async (
  data: CreateTransaction,
  user_id: string,
) => {
  try {
    const id = crypto.randomUUID();

    const result = await pool.query(
      "INSERT INTO transactions (id, name, user_id, amount, type, category_id, transaction_date, method) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)",
      [
        id,
        data.name,
        user_id,
        data.amount,
        data.type,
        data.categoryId,
        data.transactionDate,
        data.method,
      ],
    );

    if (result.rowCount === 0) {
      throw new Error("Failed to create transaction");
    }

    return { data: { id, ...data } };
  } catch (error) {
    console.error(error);
    throw new Error("Failed to create transaction");
  }
};

export const getTransactionsService = async (user_id: string) => {
  try {
    const result = await pool.query(
      "SELECT * FROM transactions WHERE user_id = $1",
      [user_id],
    );

    if (result.rowCount === 0) {
      throw new Error("No transactions found");
    }

    return result.rows;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to get transactions");
  }
};
