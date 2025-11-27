import express from "express";
import { jwtMiddleware } from "../middlewares/jwtValidation";
import {
  createCategoryController,
  getAllCategoriesController,
} from "../controllers/categoriesController";

const router = express.Router();

router.post("/categories", jwtMiddleware, createCategoryController);
router.get("/categories", jwtMiddleware, getAllCategoriesController);

export default router;
