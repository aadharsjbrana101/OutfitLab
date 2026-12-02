import { Router } from "express";
import {
  getClothing,
  getClothingById,
  createClothing,
  updateClothing,
  deleteClothing,
} from "../controllers/clothingController.js";

const router = Router();

router.get("/", getClothing);
router.get("/:id", getClothingById);
router.post("/", createClothing);
router.put("/:id", updateClothing);
router.delete("/:id", deleteClothing);

export default router;
