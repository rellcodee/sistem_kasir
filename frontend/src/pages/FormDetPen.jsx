import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

export default function FormDetailPenjualan({ mode }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ PenjualanID: "", ProdukID: "", JumlahProduk: "", Subtotal: "" });

  useEffect(() => {
    if (mode === "edit" && id) {
      api.get(`/detailpenjualan/${id}`).then(res => setForm(res.data || {})).catch(console.error);
    }
  }, [mode, id]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (mode === "create") await api.post("/detailpenjualan", form);
      else await api.put(`/detailpenjualan/${id}`, form);
      navigate("/detailpenjualan");
    } catch (err) { console.error(err); alert("Gagal"); }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold">{mode === "edit" ? "Edit Detail" : "Tambah Detail"}</h2>
      <form onSubmit={submit} className="mt-4 space-y-4 max-w-md">
        <input className="w-full border p-2" placeholder="PenjualanID" value={form.PenjualanID} onChange={e => setForm({...form, PenjualanID: e.target.value})} />
        <input className="w-full border p-2" placeholder="ProdukID" value={form.ProdukID} onChange={e => setForm({...form, ProdukID: e.target.value})} />
        <input className="w-full border p-2" placeholder="JumlahProduk" value={form.JumlahProduk} onChange={e => setForm({...form, JumlahProduk: e.target.value})} />
        <input className="w-full border p-2" placeholder="Subtotal" value={form.Subtotal} onChange={e => setForm({...form, Subtotal: e.target.value})} />
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">{mode === "edit" ? "Update" : "Simpan"}</button>
          <button type="button" onClick={() => navigate(-1)} className="px-4 py-2 bg-gray-200 rounded">Batal</button>
        </div>
      </form>
    </div>
  );
}
