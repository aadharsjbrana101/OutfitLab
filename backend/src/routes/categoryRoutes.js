import { Router } from "express";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.use(asyncHandler(protect));

router.get("/", asyncHandler(getCategories));
router.post("/", authorize("admin"), asyncHandler(createCategory));
router.put("/:id", authorize("admin"), asyncHandler(updateCategory));
router.delete("/:id", authorize("admin"), asyncHandler(deleteCategory));

export default router;
