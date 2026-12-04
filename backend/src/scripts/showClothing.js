import pool from "../config/db.js";

try {
  const result = await pool.query(
    "SELECT id, name, category, color, style, season FROM clothing_items ORDER BY id"
  );
  console.table(result.rows);
} finally {
  await pool.end();
}
