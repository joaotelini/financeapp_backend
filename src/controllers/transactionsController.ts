import type { Request, Response } from "express";
import { createTransactionSchema } from "../schemas/transactionsSchema";
import {
  createTransactionService,
  getTransactionsService,
} from "../services/transactionsServices";

export const createTransactionController = async (
  req: Request,
  res: Response,
) => {
  try {
    const userId = (req as any).user.id;
    const parsed = createTransactionSchema.safeParse(req.body);

    if (!parsed.success) {
      return res
        .status(400)
        .json({ error: "Invalid category name", details: parsed.error });
    }

    const data = parsed.data;

    const result = await createTransactionService(data, userId);

    return res.status(201).json({ result });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Transaction instance creation failed" });
  }
};

export const getTransactionsController = async (
  req: Request,
  res: Response,
) => {
  try {
    const userId = (req as any).user.id;

    const result = await getTransactionsService(userId);

    if (!result) {
      return res.status(200).json({ message: "No transactions found" });
    }

    return res.status(200).json({ result });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to get transactions" });
  }
};
