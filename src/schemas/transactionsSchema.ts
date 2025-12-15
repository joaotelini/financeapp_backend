import z from "zod";

export const createTransactionSchema = z.object({
  name: z.string().min(1).max(100),
  amount: z.number().min(3),
  type: z.enum(["income", "expense", "investiment"]),
  method: z.enum(["pix", "cash", "credit", "debit", "bank_slip"]).optional(),
  categoryId: z.uuid(),
  transactionDate: z.string(),
});

export type CreateTransaction = z.infer<typeof createTransactionSchema>;
