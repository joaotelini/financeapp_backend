import express from "express";
import { jwtMiddleware } from "../middlewares/jwtValidation";
import {
  createTransactionController,
  getTransactionsController,
} from "../controllers/transactionsController";

const router = express.Router();

router.get("/transactions", jwtMiddleware, getTransactionsController);
router.post("/transactions", jwtMiddleware, createTransactionController);

export default router;
