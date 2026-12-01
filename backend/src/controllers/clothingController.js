import { AppError } from "../utils/AppError.js";
import * as Clothing from "../models/clothingModel.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid clothing ID", 400);
  }
  return id;
}

export async function getClothing(req, res) {
  const { category, search } = req.query;
  const items = await Clothing.findAll({ category, search });
  res.json({
    success: true,
    data: items,
  });
}
