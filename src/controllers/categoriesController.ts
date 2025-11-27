import { type Request, type Response } from "express";
import { createCategorySchema } from "../schemas/categoriesSchema";
import {
  createCategoryService,
  getAllCategoriesFromUser,
} from "../services/categoriesServices";

export const createCategoryController = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;

    const parsed = createCategorySchema.safeParse(req.body);

    if (!parsed.success) {
      return res
        .status(400)
        .json({ error: "Invalid category name", details: parsed.error });
    }

    const category = await createCategoryService({
      name: parsed.data.name,
      userId,
    });

    if (!category) {
      throw new Error("Failed to create category");
    }

    return res
      .status(201)
      .json({ message: "Category created successfully", category });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Category instance creation failed" });
  }
};

export const getAllCategoriesController = async (
  req: Request,
  res: Response,
) => {
  try {
    const userId = (req as any).user.id;

    const categories = await getAllCategoriesFromUser(userId);

    if (categories.length === 0) {
      return res.status(404).json({ message: "No categories found" });
    }

    return res
      .status(200)
      .json({ message: "Categories retrieved successfully", categories });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to retrieve categories" });
  }
};
