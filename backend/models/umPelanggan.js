import { DataTypes } from "sequelize";
import db from "../config/database.js";

const Pelanggan = db.define("pelanggan", {
  PelangganID: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  NamaPelanggan: {
    type: DataTypes.STRING(255),
  },
  Alamat: {
    type: DataTypes.TEXT,
  },
  NomerTelepon: {
    type: DataTypes.STRING(15),
  },
}, {
  freezeTableName: true,
  timestamps: false,
});

export default Pelanggan;
