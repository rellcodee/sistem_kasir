import { DataTypes } from "sequelize";
import db from "../config/database.js";
import Pelanggan from "./umPelanggan.js";

const Penjualan = db.define("penjualan", {
  PenjualanID: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  TanggalPenjualan: {
    type: DataTypes.DATE,
  },
  TotalHarga: {
    type: DataTypes.DECIMAL(10,2),
  },
  PelangganID: {
    type: DataTypes.INTEGER,
    references: {
      model: Pelanggan,
      key: "PelangganID",
    },
  },
}, {
  freezeTableName: true,
  timestamps: false,
});

export default Penjualan;
