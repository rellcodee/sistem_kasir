import express from "express";
import {
  getAllDetailPenjualan,
  getDetailPenjualanById,
  createDetailPenjualan,
  updateDetailPenjualan,
  deleteDetailPenjualan,
} from "../controllers/ucDetPen.js";

const router = express.Router();

router.get("/", getAllDetailPenjualan);
router.get("/:id", getDetailPenjualanById);
router.post("/", createDetailPenjualan);
router.put("/:id", updateDetailPenjualan);
router.delete("/:id", deleteDetailPenjualan);

export default router;
