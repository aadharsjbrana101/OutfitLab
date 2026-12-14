import pool from "../config/db.js";

const PUBLIC_COLUMNS = "id, name, email, role, status, created_at";

export async function createUsersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'user',
      status VARCHAR(20) NOT NULL DEFAULT 'active',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  await pool.query(`
    ALTER TABLE users
    ADD COLUMN IF NOT EXISTS status VARCHAR(20) NOT NULL DEFAULT 'active'
  `);
}

export async function findByEmail(email) {
  const result = await pool.query(
    "SELECT * FROM users WHERE LOWER(email) = LOWER($1)",
    [email]
  );
  return result.rows[0];
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id]
  );
  return result.rows[0];
}

export async function createUser(name, email, passwordHash) {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, role, status)
     VALUES ($1, $2, $3, 'user', 'active')
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash]
  );
  return result.rows[0];
}

export async function upsertAdmin(name, email, passwordHash) {
  await pool.query(
    `INSERT INTO users (name, email, password_hash, role, status)
     VALUES ($1, $2, $3, 'admin', 'active')
     ON CONFLICT (email) DO UPDATE
     SET role = 'admin', status = 'active', password_hash = EXCLUDED.password_hash`,
    [name, email, passwordHash]
  );
}

export async function findAllUsers({ search, role, status } = {}) {
  const conditions = [];
  const values = [];

  if (typeof role === "string" && role.trim() && role !== "all") {
    values.push(role.trim().toLowerCase());
    conditions.push(`LOWER(role) = $${values.length}`);
  }

  if (typeof status === "string" && status.trim() && status !== "all") {
    values.push(status.trim().toLowerCase());
    conditions.push(`LOWER(status) = $${values.length}`);
  }

  if (typeof search === "string" && search.trim()) {
    values.push(`%${search.trim().toLowerCase()}%`);
    conditions.push(
      `(LOWER(name) LIKE $${values.length} OR LOWER(email) LIKE $${values.length} OR CAST(id AS TEXT) LIKE $${values.length})`
    );
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users ${where} ORDER BY id DESC`,
    values
  );
  return result.rows;
}

export async function updateUserByAdmin(id, { name, email, role, status }) {
  const result = await pool.query(
    `UPDATE users
     SET name = COALESCE($1, name),
         email = COALESCE($2, email),
         role = COALESCE($3, role),
         status = COALESCE($4, status)
     WHERE id = $5
     RETURNING ${PUBLIC_COLUMNS}`,
    [name ?? null, email ?? null, role ?? null, status ?? null, id]
  );
  return result.rows[0];
}

export async function removeUserById(id) {
  const result = await pool.query(
    `DELETE FROM users WHERE id = $1 RETURNING ${PUBLIC_COLUMNS}`,
    [id]
  );
  return result.rows[0];
}
