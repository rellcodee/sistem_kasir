import Pelanggan from "./umPelanggan.js";
import Penjualan from "./umPenjualan.js";
import Produk from "./umProduk.js";
import DetailPenjualan from "./umDetPen.js";

// Relasi antar tabel
Pelanggan.hasMany(Penjualan, { foreignKey: "PelangganID" });
Penjualan.belongsTo(Pelanggan, { foreignKey: "PelangganID" });

Penjualan.hasMany(DetailPenjualan, { foreignKey: "PenjualanID" });
DetailPenjualan.belongsTo(Penjualan, { foreignKey: "PenjualanID" });

Produk.hasMany(DetailPenjualan, { foreignKey: "ProdukID" });
DetailPenjualan.belongsTo(Produk, { foreignKey: "ProdukID" });

export { Pelanggan, Penjualan, Produk, DetailPenjualan };
