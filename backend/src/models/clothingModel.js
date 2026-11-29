import pool from "../config/db.js";

export async function createClothingTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS clothing_items (
      id SERIAL PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      category VARCHAR(60) NOT NULL,
      color VARCHAR(60) NOT NULL DEFAULT 'Black',
      style VARCHAR(60) NOT NULL DEFAULT 'Casual',
      season VARCHAR(60) NOT NULL DEFAULT 'All-Season',
      image_url TEXT,
      description TEXT
    )
  `);
}
