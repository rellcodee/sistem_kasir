import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

export default function FormPelanggan({ mode }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ NamaPelanggan: "", Alamat: "", NomerTelepon: "" });

  useEffect(() => {
    if (mode === "edit" && id) {
      api.get(`/pelanggan/${id}`).then(res => {
        setForm(res.data || {});
      }).catch(console.error);
    }
  }, [mode, id]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (mode === "create") await api.post("/pelanggan", form);
      else await api.put(`/pelanggan/${id}`, form);
      navigate("/pelanggan");
      alert("Berhasil disimpan");
    } catch (err) {
      console.error(err); alert("Gagal");
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold">{mode === "edit" ? "Edit Pelanggan" : "Tambah Pelanggan"}</h2>
      <form onSubmit={submit} className="mt-4 space-y-4 max-w-md">
        <input className="w-full border p-2" placeholder="Nama" value={form.NamaPelanggan} onChange={e => setForm({...form, NamaPelanggan: e.target.value})} />
        <input className="w-full border p-2" placeholder="Alamat" value={form.Alamat} onChange={e => setForm({...form, Alamat: e.target.value})} />
        <input className="w-full border p-2" placeholder="Nomer Telepon" value={form.NomerTelepon} onChange={e => setForm({...form, NomerTelepon: e.target.value})} />
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">{mode === "edit" ? "Update" : "Simpan"}</button>
          <button type="button" onClick={() => navigate(-1)} className="px-4 py-2 bg-gray-200 rounded">Batal</button>
        </div>
      </form>
    </div>
  );
}
