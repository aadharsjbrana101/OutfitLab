import pool from "../config/db.js";

try {
  await pool.query("DROP TABLE IF EXISTS users CASCADE");
  console.log("users table dropped. Restart the server to recreate it.");
} finally {
  await pool.end();
}
