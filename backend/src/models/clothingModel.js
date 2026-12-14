import pool from "../config/db.js";

export async function createClothingTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS clothing_items (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      name VARCHAR(120) NOT NULL,
      category VARCHAR(60) NOT NULL,
      color VARCHAR(60) NOT NULL DEFAULT 'Black',
      style VARCHAR(60) NOT NULL DEFAULT 'Casual',
      season VARCHAR(60) NOT NULL DEFAULT 'All-Season',
      image_url TEXT,
      description TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  await pool.query(`
    ALTER TABLE clothing_items
    ADD COLUMN IF NOT EXISTS user_id INTEGER REFERENCES users(id) ON DELETE CASCADE
  `);

  await pool.query(`
    ALTER TABLE clothing_items
    ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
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

export async function findAll({ category, search, userId, isAdmin } = {}) {
  const conditions = [];
  const values = [];

  if (!isAdmin && userId) {
    values.push(userId);
    conditions.push(`(user_id = $${values.length} OR user_id IS NULL)`);
  }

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

export async function findById(id) {
  const result = await pool.query(
    "SELECT * FROM clothing_items WHERE id = $1",
    [id]
  );
  return result.rows[0];
}

export async function findByIds(ids) {
  if (!Array.isArray(ids) || ids.length === 0) return [];
  const result = await pool.query(
    "SELECT * FROM clothing_items WHERE id = ANY($1::int[])",
    [ids]
  );
  return result.rows;
}

export async function create({ userId, name, category, color, style, season, image_url, description }) {
  const result = await pool.query(
    `INSERT INTO clothing_items (user_id, name, category, color, style, season, image_url, description)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [
      userId ?? null,
      name,
      category,
      color || "Black",
      style || "Casual",
      season || "All-Season",
      image_url || "",
      description || "",
    ]
  );
  return result.rows[0];
}

export async function update(id, { name, category, color, style, season, image_url, description }) {
  const result = await pool.query(
    `UPDATE clothing_items
     SET name = $1,
         category = $2,
         color = $3,
         style = $4,
         season = $5,
         image_url = $6,
         description = $7
     WHERE id = $8
     RETURNING *`,
    [
      name,
      category,
      color || "Black",
      style || "Casual",
      season || "All-Season",
      image_url || "",
      description || "",
      id,
    ]
  );
  return result.rows[0];
}

export async function remove(id) {
  const result = await pool.query(
    "DELETE FROM clothing_items WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
}
