import pool from "../config/db.js";
import { AppError } from "../utils/AppError.js";
import { validateUserUpdate } from "../utils/validator.js";
import * as User from "../models/userModel.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid user ID", 400);
  }
  return id;
}

export async function getAdminOverview(req, res) {
  const [usersCount, clothingCount, outfitsCount, analysesCount, recentUsers, categoryBreakdown] =
    await Promise.all([
      pool.query("SELECT COUNT(*)::int AS count FROM users"),
      pool.query("SELECT COUNT(*)::int AS count FROM clothing_items"),
      pool.query("SELECT COUNT(*)::int AS count FROM outfits"),
      pool.query("SELECT COUNT(*)::int AS count FROM outfit_analyses"),
      pool.query(
        "SELECT id, name, email, role, status, created_at FROM users ORDER BY id DESC LIMIT 5"
      ),
      pool.query(
        `SELECT category, COUNT(*)::int AS count
         FROM clothing_items
         GROUP BY category
         ORDER BY count DESC`
      ),
    ]);

  res.json({
    success: true,
    data: {
      totals: {
        users: usersCount.rows[0].count,
        clothing: clothingCount.rows[0].count,
        outfits: outfitsCount.rows[0].count,
        analyses: analysesCount.rows[0].count,
      },
      recentUsers: recentUsers.rows,
      categoryBreakdown: categoryBreakdown.rows,
    },
  });
}

export async function getUsers(req, res) {
  const { search, role, status } = req.query;
  const users = await User.findAllUsers({ search, role, status });
  res.json({ success: true, data: users });
}

export async function getUserById(req, res) {
  const user = await User.findById(parseId(req.params.id));
  if (!user) {
    throw new AppError("User not found", 404);
  }
  res.json({ success: true, data: user });
}

export async function updateUser(req, res) {
  const id = parseId(req.params.id);
  const error = validateUserUpdate(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const updated = await User.updateUserByAdmin(id, {
    name: req.body.name?.trim(),
    email: req.body.email?.trim().toLowerCase(),
    role: req.body.role,
    status: req.body.status,
  });

  if (!updated) {
    throw new AppError("User not found", 404);
  }

  res.json({
    success: true,
    message: "User updated successfully",
    data: updated,
  });
}

export async function deleteUser(req, res) {
  const id = parseId(req.params.id);
  if (id === req.user.id) {
    throw new AppError("You cannot delete your own active admin account", 400);
  }
  const deleted = await User.removeUserById(id);
  if (!deleted) {
    throw new AppError("User not found", 404);
  }
  res.json({
    success: true,
    message: "User deleted successfully",
    data: deleted,
  });
}
