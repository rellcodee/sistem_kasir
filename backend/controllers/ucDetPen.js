import DetailPenjualan from "../models/umDetPen.js";
import Produk from "../models/umProduk.js";
import Penjualan from "../models/umPenjualan.js";

export const getAllDetailPenjualan = async (req, res) => {
  try {
    const detail = await DetailPenjualan.findAll({
      include: [Produk, Penjualan],
    });
    res.json(detail);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDetailPenjualanById = async (req, res) => {
  try {
    const detail = await DetailPenjualan.findByPk(req.params.id, {
      include: [Produk, Penjualan],
    });
    if (!detail) return res.status(404).json({ message: "Detail tidak ditemukan" });
    res.json(detail);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createDetailPenjualan = async (req, res) => {
  try {
    await DetailPenjualan.create(req.body);
    res.json({ message: "Detail penjualan berhasil ditambahkan" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateDetailPenjualan = async (req, res) => {
  try {
    await DetailPenjualan.update(req.body, { where: { DetailID: req.params.id } });
    res.json({ message: "Detail penjualan berhasil diupdate" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteDetailPenjualan = async (req, res) => {
  try {
    await DetailPenjualan.destroy({ where: { DetailID: req.params.id } });
    res.json({ message: "Detail penjualan berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
