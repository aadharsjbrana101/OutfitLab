import pool from "../config/db.js";

export async function createOutfitsTables() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS outfits (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      name VARCHAR(120) NOT NULL,
      occasion VARCHAR(60) NOT NULL,
      weather VARCHAR(60) NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS outfit_items (
      id SERIAL PRIMARY KEY,
      outfit_id INTEGER NOT NULL REFERENCES outfits(id) ON DELETE CASCADE,
      clothing_id INTEGER NOT NULL REFERENCES clothing_items(id) ON DELETE CASCADE,
      slot VARCHAR(40) NOT NULL DEFAULT 'item'
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS outfit_analyses (
      id SERIAL PRIMARY KEY,
      outfit_id INTEGER UNIQUE NOT NULL REFERENCES outfits(id) ON DELETE CASCADE,
      color_score NUMERIC(4,2) NOT NULL,
      style_score NUMERIC(4,2) NOT NULL,
      weather_score NUMERIC(4,2) NOT NULL,
      occasion_score NUMERIC(4,2) NOT NULL,
      completeness_score NUMERIC(4,2) NOT NULL,
      overall_score NUMERIC(4,2) NOT NULL,
      feedback TEXT NOT NULL,
      suggestions JSONB NOT NULL DEFAULT '[]'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
}

export async function findAll({ userId, isAdmin } = {}) {
  const params = [];
  let where = "";

  if (!isAdmin && userId) {
    params.push(userId);
    where = "WHERE o.user_id = $1";
  }

  const result = await pool.query(
    `SELECT o.*,
            oa.color_score, oa.style_score, oa.weather_score,
            oa.occasion_score, oa.completeness_score, oa.overall_score,
            oa.feedback, oa.suggestions,
            COALESCE(
              json_agg(
                json_build_object(
                  'id', ci.id,
                  'name', ci.name,
                  'category', ci.category,
                  'color', ci.color,
                  'style', ci.style,
                  'season', ci.season,
                  'image_url', ci.image_url,
                  'slot', oi.slot
                )
              ) FILTER (WHERE ci.id IS NOT NULL),
              '[]'::json
            ) AS items
     FROM outfits o
     LEFT JOIN outfit_analyses oa ON oa.outfit_id = o.id
     LEFT JOIN outfit_items oi ON oi.outfit_id = o.id
     LEFT JOIN clothing_items ci ON ci.id = oi.clothing_id
     ${where}
     GROUP BY o.id, oa.id
     ORDER BY o.id DESC`,
    params
  );
  return result.rows;
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT o.*,
            oa.color_score, oa.style_score, oa.weather_score,
            oa.occasion_score, oa.completeness_score, oa.overall_score,
            oa.feedback, oa.suggestions
     FROM outfits o
     LEFT JOIN outfit_analyses oa ON oa.outfit_id = o.id
     WHERE o.id = $1`,
    [id]
  );
  return result.rows[0];
}

export async function createWithAnalysis({ userId, name, occasion, weather, items, analysis }) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const outfitResult = await client.query(
      `INSERT INTO outfits (user_id, name, occasion, weather)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [userId, name, occasion, weather]
    );
    const outfit = outfitResult.rows[0];

    for (const item of items) {
      await client.query(
        `INSERT INTO outfit_items (outfit_id, clothing_id, slot)
         VALUES ($1, $2, $3)`,
        [outfit.id, item.id, item.category || "item"]
      );
    }

    const analysisResult = await client.query(
      `INSERT INTO outfit_analyses
         (outfit_id, color_score, style_score, weather_score, occasion_score, completeness_score, overall_score, feedback, suggestions)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb)
       RETURNING *`,
      [
        outfit.id,
        analysis.colorOutOfTen,
        analysis.styleOutOfTen,
        analysis.weatherOutOfTen,
        analysis.occasionOutOfTen,
        analysis.completenessOutOfTen,
        analysis.overallScore,
        analysis.feedback,
        JSON.stringify(analysis.suggestions),
      ]
    );

    await client.query("COMMIT");
    return {
      ...outfit,
      ...analysisResult.rows[0],
      items,
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function remove(id) {
  const result = await pool.query(
    "DELETE FROM outfits WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
}
