import { Router } from "express";
import {
  getOutfits,
  analyzeOutfitPreview,
  createOutfit,
  deleteOutfit,
} from "../controllers/outfitController.js";
import { protect } from "../middleware/authMiddleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.use(asyncHandler(protect));

router.get("/", asyncHandler(getOutfits));
router.post("/analyze", asyncHandler(analyzeOutfitPreview));
router.post("/", asyncHandler(createOutfit));
router.delete("/:id", asyncHandler(deleteOutfit));

export default router;
