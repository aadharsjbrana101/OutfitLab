import pool from "../config/db.js";

export async function createCategoriesTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS categories (
      id SERIAL PRIMARY KEY,
      name VARCHAR(80) UNIQUE NOT NULL,
      slug VARCHAR(80) UNIQUE NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      status VARCHAR(20) NOT NULL DEFAULT 'active',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
}

export async function seedCategories() {
  const defaults = [
    ["Tops", "tops", "T-shirts, shirts, polos, and everyday tops", "active"],
    ["Bottoms", "bottoms", "Jeans, trousers, chinos, and casual bottoms", "active"],
    ["Jackets", "jackets", "Outerwear, denim jackets, blazers, and hoodies", "active"],
    ["Shoes", "shoes", "Sneakers, boots, loafers, and formal footwear", "active"],
    ["Accessories", "accessories", "Watches, caps, belts, and statement pieces", "active"],
  ];

  for (const [name, slug, description, status] of defaults) {
    await pool.query(
      `INSERT INTO categories (name, slug, description, status)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (slug) DO NOTHING`,
      [name, slug, description, status]
    );
  }
}

export async function findAll({ search, status } = {}) {
  const conditions = [];
  const values = [];

  if (typeof status === "string" && status.trim() && status !== "all") {
    values.push(status.trim().toLowerCase());
    conditions.push(`LOWER(c.status) = $${values.length}`);
  }

  if (typeof search === "string" && search.trim()) {
    values.push(`%${search.trim().toLowerCase()}%`);
    conditions.push(
      `(LOWER(c.name) LIKE $${values.length} OR LOWER(c.description) LIKE $${values.length})`
    );
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const result = await pool.query(
    `SELECT c.*, COUNT(ci.id)::int AS item_count
     FROM categories c
     LEFT JOIN clothing_items ci ON LOWER(ci.category) = LOWER(c.name)
     ${where}
     GROUP BY c.id
     ORDER BY c.id ASC`,
    values
  );
  return result.rows;
}

export async function findById(id) {
  const result = await pool.query("SELECT * FROM categories WHERE id = $1", [id]);
  return result.rows[0];
}

export async function create({ name, description, status }) {
  const cleanName = name.trim();
  const slug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const result = await pool.query(
    `INSERT INTO categories (name, slug, description, status)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [cleanName, slug, description || "", status || "active"]
  );
  return result.rows[0];
}

export async function update(id, { name, description, status }) {
  const cleanName = name.trim();
  const slug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const result = await pool.query(
    `UPDATE categories
     SET name = $1,
         slug = $2,
         description = $3,
         status = $4,
         updated_at = NOW()
     WHERE id = $5
     RETURNING *`,
    [cleanName, slug, description || "", status || "active", id]
  );
  return result.rows[0];
}

export async function remove(id) {
  const result = await pool.query(
    "DELETE FROM categories WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
}
