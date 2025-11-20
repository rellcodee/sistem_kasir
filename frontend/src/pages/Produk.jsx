import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Table from "../components/Tabel";
import ActionButtons from "../components/ActionButton";

export default function Produk() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const fetchProduk = async () => {
    try {
      const res = await api.get("/produk");
      setData(res.data || []);
    } catch (err) {
      console.error(err);
      setData([]);
    }
  };

  useEffect(() => {
    fetchProduk();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Hapus produk ini?")) return;
    try {
      await api.delete(`/produk/${id}`);
      fetchProduk();
    } catch (err) {
      console.error(err);
      alert("Gagal hapus");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Produk</h2>
        <div>
          <button
            onClick={() => navigate("/produk/tambah")}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            + Tambah Produk
          </button>
        </div>
      </div>

      <Table columns={["Produk ID","Nama Produk","Harga","Stok","Actions"]}>
        {data.map((p) => (
          <tr key={p.ProdukID} className="hover:bg-gray-50">
            <td className="px-4 py-2 text-sm">{p.ProdukID}</td>
            <td className="px-4 py-2 text-sm">{p.NamaProduk}</td>
            <td className="px-4 py-2 text-sm">{p.Harga}</td>
            <td className="px-4 py-2 text-sm">{p.Stok ?? "-"}</td>
            <td className="px-4 py-2">
              <ActionButtons
                onEdit={() => navigate(`/produk/edit/${p.ProdukID}`)}
                onDelete={() => handleDelete(p.ProdukID)}
              />
            </td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
