import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

export default function FormPenjualan({ mode }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ TanggalPenjualan: "", TotalHarga: "", PelangganID: "" });

  useEffect(() => {
    if (mode === "edit" && id) {
      api.get(`/penjualan/${id}`).then(res => setForm(res.data || {})).catch(console.error);
    }
  }, [mode, id]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (mode === "create") await api.post("/penjualan", form);
      else await api.put(`/penjualan/${id}`, form);
      navigate("/penjualan");
    } catch (err) { console.error(err); alert("Gagal"); }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold">{mode === "edit" ? "Edit Penjualan" : "Tambah Penjualan"}</h2>
      <form onSubmit={submit} className="mt-4 space-y-4 max-w-md">
        <input className="w-full border p-2" placeholder="Tanggal (YYYY-MM-DD)" value={form.TanggalPenjualan} onChange={e => setForm({...form, TanggalPenjualan: e.target.value})} />
        <input className="w-full border p-2" placeholder="TotalHarga" value={form.TotalHarga} onChange={e => setForm({...form, TotalHarga: e.target.value})} />
        <input className="w-full border p-2" placeholder="PelangganID" value={form.PelangganID} onChange={e => setForm({...form, PelangganID: e.target.value})} />
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">{mode === "edit" ? "Update" : "Simpan"}</button>
          <button type="button" onClick={() => navigate(-1)} className="px-4 py-2 bg-gray-200 rounded">Batal</button>
        </div>
      </form>
    </div>
  );
}
