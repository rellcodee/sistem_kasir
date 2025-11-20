import express from 'express';
import cors from 'cors';

import "./models/relation.js";

import PelangganRoute from './routes/rPelanggan.js';
import ProdukRoute from './routes/rProduk.js';
import PenjualanRoute from './routes/rPenjualan.js';
import DetailPenjualanRoute from './routes/rDetPen.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use("/pelanggan", PelangganRoute);
app.use("/produk", ProdukRoute);
app.use("/penjualan", PenjualanRoute);
app.use("/detailpenjualan", DetailPenjualanRoute);

app.listen(3000, () => console.log('Server is running on port 3000'));