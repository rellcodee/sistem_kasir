import Produk from "../models/umProduk.js";

export const getAllProduk = async (req, res) => {
  try {
    const produk = await Produk.findAll();
    res.json(produk);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProdukById = async (req, res) => {
  try {
    const produk = await Produk.findByPk(req.params.id);
    if (!produk) return res.status(404).json({ message: "Produk tidak ditemukan" });
    res.json(produk);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createProduk = async (req, res) => {
  try {
    await Produk.create(req.body);
    res.json({ message: "Produk berhasil ditambahkan" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProduk = async (req, res) => {
  try {
    await Produk.update(req.body, { where: { ProdukID: req.params.id } });
    res.json({ message: "Produk berhasil diupdate" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteProduk = async (req, res) => {
  try {
    await Produk.destroy({ where: { ProdukID: req.params.id } });
    res.json({ message: "Produk berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
