import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

export default function FormProduk({ mode }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ NamaProduk: "", Harga: "", Stok: "" });

  useEffect(() => {
    if (mode === "edit" && id) {
      api.get(`/produk/${id}`).then(res => {
        // backend mungkin kirim objek, disesuaikan:
        const d = res.data;
        setForm({ NamaProduk: d.NamaProduk ?? "", Harga: d.Harga ?? "", Stok: d.Stok ?? "" });
      }).catch(console.error);
    }
  }, [mode, id]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (mode === "create") {
        await api.post("/produk", form);
      } else {
        await api.put(`/produk/${id}`, form);
      }
      navigate("/produk");
    } catch (err) {
      console.error(err);
      alert("Gagal menyimpan");
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold">{mode === "edit" ? "Edit Produk" : "Tambah Produk"}</h2>

      <form onSubmit={submit} className="mt-4 space-y-4 max-w-md">
        <div>
          <label className="block text-sm">Nama Produk</label>
          <input value={form.NamaProduk} onChange={e => setForm({...form, NamaProduk: e.target.value})}
            className="w-full border p-2 rounded" />
        </div>

        <div>
          <label className="block text-sm">Harga</label>
          <input value={form.Harga} onChange={e => setForm({...form, Harga: e.target.value})}
            className="w-full border p-2 rounded" />
        </div>

        <div>
          <label className="block text-sm">Stok</label>
          <input value={form.Stok} onChange={e => setForm({...form, Stok: e.target.value})}
            className="w-full border p-2 rounded" />
        </div>

        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">{mode === "edit" ? "Update" : "Simpan"}</button>
          <button type="button" onClick={() => navigate(-1)} className="px-4 py-2 bg-gray-200 rounded">Batal</button>
        </div>
      </form>
    </div>
  );
}
