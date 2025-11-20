import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Table from "../components/Tabel";
import ActionButtons from "../components/ActionButton";

export default function Pelanggan() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const fetch = async () => {
    try {
      const res = await api.get("/pelanggan");
      setData(res.data || []);
    } catch (err) {
      console.error(err);
      setData([]);
    }
  };

  useEffect(() => { fetch(); }, []);

  const handleDelete = async (id) => {
    if (!confirm("Hapus pelanggan?")) return;
    try {
      await api.delete(`/pelanggan/${id}`);
      fetch();
    } catch (err) { console.error(err); alert("Gagal"); }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Pelanggan</h2>
        <div>
          <button onClick={() => navigate("/pelanggan/tambah")} className="px-4 py-2 bg-green-600 text-white rounded">+ Tambah Pelanggan</button>
        </div>
      </div>

      <Table columns={["Pelanggan ID","Nama Pelanggan","Alamat","Nomer Telepon","Actions"]}>
        {data.map(p => (
          <tr key={p.PelangganID} className="hover:bg-gray-50">
            <td className="px-4 py-2">{p.PelangganID}</td>
            <td className="px-4 py-2">{p.NamaPelanggan}</td>
            <td className="px-4 py-2">{p.Alamat}</td>
            <td className="px-4 py-2">{p.NomerTelepon}</td>
            <td className="px-4 py-2">
              <ActionButtons onEdit={() => navigate(`/pelanggan/edit/${p.PelangganID}`)} onDelete={() => handleDelete(p.PelangganID)} />
            </td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
