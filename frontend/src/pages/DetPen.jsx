import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api.js";
import Table from "../components/Tabel.jsx";
import ActionButtons from "../components/ActionButton.jsx";

export default function DetailPenjualan() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const fetch = async () => {
    try { const res = await api.get("/detailpenjualan"); setData(res.data || []); } 
    catch (err) { console.error(err); setData([]); }
  };

  useEffect(() => { fetch(); }, []);

  const handleDelete = async (id) => {
    if (!confirm("Hapus detail ini?")) return;
    try { await api.delete(`/detailpenjualan/${id}`); fetch(); } catch (err) { console.error(err); alert("Gagal"); }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Detail Penjualan</h2>
        <div>
          <button onClick={() => navigate("/detailpenjualan/tambah")} className="px-4 py-2 bg-green-600 text-white rounded">+ Tambah Detail Penjualan</button>
        </div>
      </div>

      <Table columns={["Detail ID","Penjualan ID","Produk ID","Jumlah Produk","Subtotal","Actions"]}>
        {data.map(d => (
          <tr key={d.DetailID} className="hover:bg-gray-50">
            <td className="px-4 py-2">{d.DetailID}</td>
            <td className="px-4 py-2">{d.PenjualanID}</td>
            <td className="px-4 py-2">{d.ProdukID}</td>
            <td className="px-4 py-2">{d.JumlahProduk}</td>
            <td className="px-4 py-2">{d.Subtotal}</td>
            <td className="px-4 py-2">
              <ActionButtons onEdit={() => navigate(`/detailpenjualan/edit/${d.DetailID}`)} onDelete={() => handleDelete(d.DetailID)} />
            </td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
