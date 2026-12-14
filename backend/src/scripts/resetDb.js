import pool from "../config/db.js";

try {
  await pool.query(
    "DROP TABLE IF EXISTS outfit_analyses, outfit_items, outfits, clothing_items, categories, users CASCADE"
  );
  console.log("All OutfitLab tables dropped. Restart the server to recreate them.");
} finally {
  await pool.end();
}
