import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Table from "../components/Tabel";
import ActionButtons from "../components/ActionButton";

export default function Penjualan() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const fetch = async () => {
    try {
      const res = await api.get("/penjualan");
      setData(res.data || []);
    } catch (err) { console.error(err); setData([]); }
  };

  useEffect(() => { fetch(); }, []);

  const handleDelete = async (id) => {
    if (!confirm("Hapus penjualan?")) return;
    try { await api.delete(`/penjualan/${id}`); fetch(); } catch (err) { console.error(err); alert("Gagal"); }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Penjualan</h2>
        <div>
          <button onClick={() => navigate("/penjualan/tambah")} className="px-4 py-2 bg-green-600 text-white rounded">+ Tambah Penjualan</button>
        </div>
      </div>

      <Table columns={["Penjualan ID","Tanggal Penjualan","Total Harga","Pelanggan ID","Actions"]}>
        {data.map(p => (
          <tr key={p.PenjualanID} className="hover:bg-gray-50">
            <td className="px-4 py-2">{p.PenjualanID}</td>
            <td className="px-4 py-2">{p.TanggalPenjualan}</td>
            <td className="px-4 py-2">{p.TotalHarga}</td>
            <td className="px-4 py-2">{p.PelangganID}</td>
            <td className="px-4 py-2">
              <ActionButtons onEdit={() => navigate(`/penjualan/edit/${p.PenjualanID}`)} onDelete={() => handleDelete(p.PenjualanID)} />
            </td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
