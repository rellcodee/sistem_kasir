import { DataTypes } from "sequelize";
import db from "../config/database.js";

const Produk = db.define("produk", {
  ProdukID: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  NamaProduk: {
    type: DataTypes.STRING(255),
  },
  Harga: {
    type: DataTypes.DECIMAL(10,2),
  },
  Stok: {
    type: DataTypes.INTEGER,
  },
}, {
  freezeTableName: true,
  timestamps: false,
});

export default Produk;
