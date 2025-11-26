import express from "express";
import { jwtMiddleware } from "../middlewares/jwtValidation";
import { createCategoryController } from "../controllers/categoriesController";

const router = express.Router();

router.post("/categories", jwtMiddleware, createCategoryController);

export default router;
