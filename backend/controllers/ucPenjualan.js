import Penjualan from "../models/umPenjualan.js";
import Pelanggan from "../models/umPelanggan.js";

export const getAllPenjualan = async (req, res) => {
  try {
    const penjualan = await Penjualan.findAll({
      include: Pelanggan,
    });
    res.json(penjualan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPenjualanById = async (req, res) => {
  try {
    const penjualan = await Penjualan.findByPk(req.params.id, {
      include: Pelanggan,
    });
    if (!penjualan) return res.status(404).json({ message: "Penjualan tidak ditemukan" });
    res.json(penjualan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createPenjualan = async (req, res) => {
  try {
    await Penjualan.create(req.body);
    res.json({ message: "Penjualan berhasil ditambahkan" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePenjualan = async (req, res) => {
  try {
    await Penjualan.update(req.body, { where: { PenjualanID: req.params.id } });
    res.json({ message: "Penjualan berhasil diupdate" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deletePenjualan = async (req, res) => {
  try {
    await Penjualan.destroy({ where: { PenjualanID: req.params.id } });
    res.json({ message: "Penjualan berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
