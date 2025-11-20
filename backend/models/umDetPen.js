import { DataTypes } from "sequelize";
import db from "../config/database.js";
import Penjualan from "./umPenjualan.js";
import Produk from "./umProduk.js";

const DetailPenjualan = db.define("detailpenjualan", {
  DetailID: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  PenjualanID: {
    type: DataTypes.INTEGER,
    references: {
      model: Penjualan,
      key: "PenjualanID",
    },
  },
  ProdukID: {
    type: DataTypes.INTEGER,
    references: {
      model: Produk,
      key: "ProdukID",
    },
  },
  JumlahProduk: {
    type: DataTypes.INTEGER,
  },
  Subtotal: {
    type: DataTypes.DECIMAL(10,2),
  },
}, {
  freezeTableName: true,
  timestamps: false,
});

export default DetailPenjualan;
