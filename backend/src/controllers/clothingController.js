import { AppError } from "../utils/AppError.js";
import { validateClothing } from "../utils/validator.js";
import * as Clothing from "../models/clothingModel.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid clothing ID", 400);
  }
  return id;
}

function ensureCanModify(item, user) {
  if (user.role === "admin") return;
  if (item.user_id && item.user_id !== user.id) {
    throw new AppError("You do not have permission to modify this item", 403);
  }
  if (item.user_id === null && user.role !== "admin") {
    throw new AppError("Only admins can modify starter catalog items", 403);
  }
}

export async function getClothing(req, res) {
  const { category, search } = req.query;
  const items = await Clothing.findAll({
    category,
    search,
    userId: req.user?.id,
    isAdmin: req.user?.role === "admin",
  });
  res.json({
    success: true,
    data: items,
  });
}

export async function getClothingById(req, res) {
  const item = await Clothing.findById(parseId(req.params.id));
  if (!item) {
    throw new AppError("Clothing item not found", 404);
  }
  if (req.user?.role !== "admin" && item.user_id && item.user_id !== req.user?.id) {
    throw new AppError("You do not have permission to view this item", 403);
  }
  res.json({
    success: true,
    data: item,
  });
}

export async function createClothing(req, res) {
  const error = validateClothing(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const item = await Clothing.create({
    ...req.body,
    userId: req.user.id,
    name: req.body.name.trim(),
    category: req.body.category.trim(),
    color: req.body.color?.trim(),
    style: req.body.style?.trim(),
    season: req.body.season?.trim(),
  });
  res.status(201).json({
    success: true,
    message: "Clothing item added successfully",
    data: item,
  });
}

export async function updateClothing(req, res) {
  const id = parseId(req.params.id);
  const existing = await Clothing.findById(id);
  if (!existing) {
    throw new AppError("Clothing item not found", 404);
  }
  ensureCanModify(existing, req.user);

  const error = validateClothing(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const item = await Clothing.update(id, {
    ...req.body,
    name: req.body.name.trim(),
    category: req.body.category.trim(),
    color: req.body.color?.trim(),
    style: req.body.style?.trim(),
    season: req.body.season?.trim(),
  });
  res.json({
    success: true,
    message: "Clothing item updated successfully",
    data: item,
  });
}

export async function deleteClothing(req, res) {
  const id = parseId(req.params.id);
  const existing = await Clothing.findById(id);
  if (!existing) {
    throw new AppError("Clothing item not found", 404);
  }
  ensureCanModify(existing, req.user);

  const item = await Clothing.remove(id);
  res.json({
    success: true,
    message: "Clothing item deleted successfully",
    data: item,
  });
}
