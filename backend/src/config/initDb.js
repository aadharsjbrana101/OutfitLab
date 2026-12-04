import { ensureDatabase, testConnection } from "./db.js";
import { createClothingTable, seedClothing } from "../models/clothingModel.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createClothingTable();
  await seedClothing();
}
