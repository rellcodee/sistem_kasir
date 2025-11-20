import { Routes, Route, Link } from "react-router-dom";
import Produk from "./pages/Produk";
import FormProduk from "./pages/FormProduk";
import Pelanggan from "./pages/Pelanggan";
import FormPelanggan from "./pages/FormPelanggan";
import Penjualan from "./pages/Penjualan";
import FormPenjualan from "./pages/FormPenjualan";
import DetailPenjualan from "./pages/DetPen";
import FormDetailPenjualan from "./pages/FormDetPen";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow p-4">
        <div className="max-w-6xl mx-auto flex items-center gap-6">
          <h1 className="text-xl font-semibold text-green-800">Kasir Dashboard</h1>
          <nav className="flex gap-3 text-sm">
            <Link to="/produk" className="px-3 py-1 rounded hover:bg-gray-100">Produk</Link>
            <Link to="/pelanggan" className="px-3 py-1 rounded hover:bg-gray-100">Pelanggan</Link>
            <Link to="/penjualan" className="px-3 py-1 rounded hover:bg-gray-100">Penjualan</Link>
            <Link to="/detailpenjualan" className="px-3 py-1 rounded hover:bg-gray-100">DetailPenjualan</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Produk />} />
          <Route path="/produk" element={<Produk />} />
          <Route path="/produk/tambah" element={<FormProduk mode="create" />} />
          <Route path="/produk/edit/:id" element={<FormProduk mode="edit" />} />

          <Route path="/pelanggan" element={<Pelanggan />} />
          <Route path="/pelanggan/tambah" element={<FormPelanggan mode="create" />} />
          <Route path="/pelanggan/edit/:id" element={<FormPelanggan mode="edit" />} />

          <Route path="/penjualan" element={<Penjualan />} />
          <Route path="/penjualan/tambah" element={<FormPenjualan mode="create" />} />
          <Route path="/penjualan/edit/:id" element={<FormPenjualan mode="edit" />} />

          <Route path="/detailpenjualan" element={<DetailPenjualan />} />
          <Route path="/detailpenjualan/tambah" element={<FormDetailPenjualan mode="create" />} />
          <Route path="/detailpenjualan/edit/:id" element={<FormDetailPenjualan mode="edit" />} />
        </Routes>
      </main>
    </div>
  );
}
