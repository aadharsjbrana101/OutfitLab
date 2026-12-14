import { AppError } from "../utils/AppError.js";
import { validateOutfit } from "../utils/validator.js";
import { evaluateOutfit } from "../utils/outfitScorer.js";
import * as Clothing from "../models/clothingModel.js";
import * as Outfit from "../models/outfitModel.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid outfit ID", 400);
  }
  return id;
}

export async function getOutfits(req, res) {
  const outfits = await Outfit.findAll({
    userId: req.user.id,
    isAdmin: req.user.role === "admin",
  });
  res.json({ success: true, data: outfits });
}

export async function analyzeOutfitPreview(req, res) {
  const { itemIds, occasion = "Casual", weather = "Mild" } = req.body ?? {};
  if (!Array.isArray(itemIds) || itemIds.length === 0) {
    throw new AppError("Select at least one clothing item to analyze", 400);
  }
  const numericIds = itemIds.map(Number).filter((n) => Number.isInteger(n) && n > 0);
  const items = await Clothing.findByIds(numericIds);
  if (items.length === 0) {
    throw new AppError("Selected clothing items were not found", 404);
  }

  const analysis = evaluateOutfit(items, occasion, weather);
  res.json({
    success: true,
    data: { items, occasion, weather, analysis },
  });
}

export async function createOutfit(req, res) {
  const error = validateOutfit(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const numericIds = req.body.itemIds
    .map(Number)
    .filter((n) => Number.isInteger(n) && n > 0);
  const items = await Clothing.findByIds(numericIds);
  if (items.length === 0) {
    throw new AppError("Selected clothing items were not found", 404);
  }

  const analysis = evaluateOutfit(items, req.body.occasion, req.body.weather);
  const created = await Outfit.createWithAnalysis({
    userId: req.user.id,
    name: req.body.name.trim(),
    occasion: req.body.occasion.trim(),
    weather: req.body.weather.trim(),
    items,
    analysis,
  });

  res.status(201).json({
    success: true,
    message: "Outfit saved and analyzed",
    data: created,
  });
}

export async function deleteOutfit(req, res) {
  const id = parseId(req.params.id);
  const existing = await Outfit.findById(id);
  if (!existing) {
    throw new AppError("Outfit not found", 404);
  }
  if (req.user.role !== "admin" && existing.user_id !== req.user.id) {
    throw new AppError("You do not have permission to delete this outfit", 403);
  }
  const deleted = await Outfit.remove(id);
  res.json({
    success: true,
    message: "Outfit deleted successfully",
    data: deleted,
  });
}
