"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { HiOutlineArrowLeft } from "react-icons/hi";
import Link from "next/link";
import { showToast } from "@/components/ToastContainer";
import { use } from "react";

const categories = ["Audio", "Accessories", "Wearables", "Home", "Lifestyle"];

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [form, setForm] = useState({
    name: "", description: "", price: "", image: "", category: "Audio", featured: false,
  });

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setForm({
          name: data.name,
          description: data.description,
          price: String(data.price),
          image: data.image,
          category: data.category,
          featured: data.featured,
        });
        setFetching(false);
      });
  }, [id]);

  function update(field: string, value: string | boolean) {
    setForm((p) => ({ ...p, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch(`/api/admin/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setLoading(false);
    if (res.ok) {
      showToast("Produit mis à jour !");
      router.push("/admin/products");
    } else {
      showToast("Erreur", "error");
    }
  }

  const inputClass = "w-full px-4 py-3 rounded-xl border border-border bg-bg text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all";

  if (fetching) {
    return (
      <div className="space-y-4">
        <div className="skeleton h-8 w-48 rounded-xl" />
        <div className="skeleton h-64 w-full max-w-2xl rounded-2xl" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/products" className="p-2 rounded-lg hover:bg-bg-elevated transition-colors">
          <HiOutlineArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold">Modifier le produit</h1>
          <p className="text-text-secondary text-sm mt-0.5">{form.name}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
        <div className="bg-bg-card border border-border rounded-2xl p-6 space-y-5">
          <div>
            <label className="block text-xs font-medium mb-2 text-text-secondary">Nom du produit</label>
            <input value={form.name} onChange={(e) => update("name", e.target.value)} className={inputClass} required />
          </div>
          <div>
            <label className="block text-xs font-medium mb-2 text-text-secondary">Description</label>
            <textarea value={form.description} onChange={(e) => update("description", e.target.value)} className={`${inputClass} min-h-[100px] resize-y`} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-2 text-text-secondary">Prix (€)</label>
              <input type="number" step="0.01" value={form.price} onChange={(e) => update("price", e.target.value)} className={inputClass} required />
            </div>
            <div>
              <label className="block text-xs font-medium mb-2 text-text-secondary">Catégorie</label>
              <select value={form.category} onChange={(e) => update("category", e.target.value)} className={inputClass}>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium mb-2 text-text-secondary">URL de l'image</label>
            <input value={form.image} onChange={(e) => update("image", e.target.value)} className={inputClass} required />
          </div>
          {form.image && (
            <img src={form.image} alt="Preview" className="w-24 h-24 rounded-xl object-cover" />
          )}
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={form.featured} onChange={(e) => update("featured", e.target.checked)} className="w-4 h-4 rounded border-border text-accent focus:ring-accent/20" />
            <span className="text-sm font-medium">Mettre en vedette</span>
          </label>
        </div>

        <div className="flex gap-3">
          <motion.button
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-xl text-sm font-medium transition-colors flex items-center gap-2"
          >
            {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : "Enregistrer"}
          </motion.button>
          <Link href="/admin/products">
            <button type="button" className="px-6 py-3 rounded-xl text-sm font-medium border border-border hover:bg-bg-elevated transition-colors">
              Annuler
            </button>
          </Link>
        </div>
      </form>
    </div>
  );
}
