import { Sequelize } from 'sequelize';

const db = new Sequelize("penjualan_SAS","root","",{
    host: "localhost",
    dialect: "mysql"
})

export default db;