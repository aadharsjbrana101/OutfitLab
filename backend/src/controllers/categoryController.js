import { AppError } from "../utils/AppError.js";
import { validateCategory } from "../utils/validator.js";
import * as Category from "../models/categoryModel.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid category ID", 400);
  }
  return id;
}

export async function getCategories(req, res) {
  const { search, status } = req.query;
  const categories = await Category.findAll({ search, status });
  res.json({ success: true, data: categories });
}

export async function createCategory(req, res) {
  const error = validateCategory(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const category = await Category.create(req.body);
  res.status(201).json({
    success: true,
    message: "Category created successfully",
    data: category,
  });
}

export async function updateCategory(req, res) {
  const id = parseId(req.params.id);
  const error = validateCategory(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const category = await Category.update(id, req.body);
  if (!category) {
    throw new AppError("Category not found", 404);
  }
  res.json({
    success: true,
    message: "Category updated successfully",
    data: category,
  });
}

export async function deleteCategory(req, res) {
  const category = await Category.remove(parseId(req.params.id));
  if (!category) {
    throw new AppError("Category not found", 404);
  }
  res.json({
    success: true,
    message: "Category deleted successfully",
    data: category,
  });
}
