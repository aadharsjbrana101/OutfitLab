import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createCategoriesTable, seedCategories } from "../models/categoryModel.js";
import { createClothingTable, seedClothing } from "../models/clothingModel.js";
import { createOutfitsTables } from "../models/outfitModel.js";
import { seedAdmin } from "./seedAdmin.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createCategoriesTable();
  await seedCategories();
  await createClothingTable();
  await seedClothing();
  await createOutfitsTables();
  await seedAdmin();
}
