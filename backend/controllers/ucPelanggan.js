import Pelanggan from "../models/umPelanggan.js";

export const getAllPelanggan = async (req, res) => {
  try {
    const pelanggan = await Pelanggan.findAll();
    res.json(pelanggan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPelangganById = async (req, res) => {
  try {
    const pelanggan = await Pelanggan.findByPk(req.params.id);
    if (!pelanggan) return res.status(404).json({ message: "Pelanggan tidak ditemukan" });
    res.json(pelanggan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createPelanggan = async (req, res) => {
  try {
    await Pelanggan.create(req.body);
    res.json({ message: "Pelanggan berhasil ditambahkan" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePelanggan = async (req, res) => {
  try {
    await Pelanggan.update(req.body, { where: { PelangganID: req.params.id } });
    res.json({ message: "Pelanggan berhasil diupdate" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deletePelanggan = async (req, res) => {
  try {
    await Pelanggan.destroy({ where: { PelangganID: req.params.id } });
    res.json({ message: "Pelanggan berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
