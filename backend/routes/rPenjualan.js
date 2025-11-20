import express from "express";
import {
  getAllPenjualan,
  getPenjualanById,
  createPenjualan,
  updatePenjualan,
  deletePenjualan,
} from "../controllers/ucPenjualan.js";

const router = express.Router();

router.get("/", getAllPenjualan);
router.get("/:id", getPenjualanById);
router.post("/", createPenjualan);
router.put("/:id", updatePenjualan);
router.delete("/:id", deletePenjualan);

export default router;
