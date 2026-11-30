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

export async function seedClothing() {
  const result = await pool.query(
    "SELECT COUNT(*)::int AS count FROM clothing_items"
  );

  if (result.rows[0].count === 0) {
    await pool.query(
      `INSERT INTO clothing_items (name, category, color, style, season, image_url, description)
       VALUES
         ($1, $2, $3, $4, $5, $6, $7),
         ($8, $9, $10, $11, $12, $13, $14),
         ($15, $16, $17, $18, $19, $20, $21),
         ($22, $23, $24, $25, $26, $27, $28),
         ($29, $30, $31, $32, $33, $34, $35),
         ($36, $37, $38, $39, $40, $41, $42)`,
      [
        "Black T-Shirt", "Tops", "Black", "Casual", "Summer", "", "Essential crew-neck cotton tee",
        "Blue Jeans", "Bottoms", "Blue", "Casual", "All-Season", "", "Classic straight-fit denim jeans",
        "White Sneakers", "Shoes", "White", "Casual", "All-Season", "", "Minimalist low-top everyday sneakers",
        "Denim Jacket", "Jackets", "Blue", "Casual", "Mild", "", "Classic layered denim outerwear",
        "White Shirt", "Tops", "White", "Formal", "All-Season", "", "Crisp tailored button-down shirt",
        "Classic Watch", "Accessories", "Black", "Formal", "All-Season", "", "Leather-strap analog wristwatch",
      ]
    );
  }
}

export async function findAll({ category, search } = {}) {
  const conditions = [];
  const values = [];

  if (typeof category === "string" && category.trim() && category.trim().toLowerCase() !== "all") {
    values.push(category.trim().toLowerCase());
    conditions.push(`LOWER(category) = $${values.length}`);
  }

  if (typeof search === "string" && search.trim()) {
    values.push(`%${search.trim().toLowerCase()}%`);
    conditions.push(
      `(LOWER(name) LIKE $${values.length} OR LOWER(color) LIKE $${values.length} OR LOWER(style) LIKE $${values.length})`
    );
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const result = await pool.query(
    `SELECT * FROM clothing_items ${where} ORDER BY id DESC`,
    values
  );

  return result.rows;
}
