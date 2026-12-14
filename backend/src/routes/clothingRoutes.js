import { Router } from "express";
import {
  getClothing,
  getClothingById,
  createClothing,
  updateClothing,
  deleteClothing,
} from "../controllers/clothingController.js";
import { protect } from "../middleware/authMiddleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.use(asyncHandler(protect));

router.get("/", asyncHandler(getClothing));
router.get("/:id", asyncHandler(getClothingById));
router.post("/", asyncHandler(createClothing));
router.put("/:id", asyncHandler(updateClothing));
router.delete("/:id", asyncHandler(deleteClothing));

export default router;
