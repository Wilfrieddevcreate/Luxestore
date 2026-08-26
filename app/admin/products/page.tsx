"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineSearch } from "react-icons/hi";
import { formatPrice } from "@/lib/utils";
import { showToast } from "@/components/ToastContainer";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  featured: boolean;
  _count: { orderItems: number };
}

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/admin/products").then((r) => r.json()).then((d) => { setProducts(d); setLoading(false); });
  }, []);

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Supprimer "${name}" ?`)) return;
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((p) => p.filter((x) => x.id !== id));
      showToast("Produit supprimé");
    } else {
      showToast("Erreur", "error");
    }
  }

  const filtered = search
    ? products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    : products;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-text-secondary text-sm">{products.length} produit{products.length !== 1 ? "s" : ""} au total</p>
        </div>
        <Link href="/admin/products/new">
          <motion.button whileTap={{ scale: 0.97 }} className="w-full sm:w-auto bg-accent hover:bg-accent-hover text-white px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-md shadow-accent/20">
            <HiOutlinePlus className="w-4 h-4" /> Nouveau produit
          </motion.button>
        </Link>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <HiOutlineSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
        <input
          type="text"
          placeholder="Rechercher un produit..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-bg-card text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all"
        />
      </div>

      {/* Product cards on mobile, table on desktop */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="bg-bg-card border border-border rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="skeleton w-12 h-12 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <div className="skeleton h-4 w-2/3 rounded" />
                  <div className="skeleton h-3 w-1/3 rounded" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-text-muted text-sm">Aucun produit trouvé</div>
      ) : (
        <>
          {/* Mobile: card list */}
          <div className="sm:hidden space-y-2">
            <AnimatePresence>
              {filtered.map((p) => (
                <motion.div key={p.id} layout exit={{ opacity: 0, x: -50 }} className="bg-bg-card border border-border rounded-xl p-3.5">
                  <div className="flex items-center gap-3">
                    <img src={p.image} alt="" className="w-14 h-14 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{p.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-text-muted">{p.category}</span>
                        {p.featured && <span className="text-[10px] font-semibold text-accent bg-accent-subtle px-1.5 py-0.5 rounded-full">Vedette</span>}
                      </div>
                      <p className="text-sm font-bold mt-1">{formatPrice(p.price)}</p>
                    </div>
                    <div className="flex flex-col gap-1 shrink-0">
                      <Link href={`/admin/products/${p.id}/edit`}>
                        <button className="p-2 rounded-lg hover:bg-bg-elevated text-text-muted hover:text-accent transition-all"><HiOutlinePencil className="w-4 h-4" /></button>
                      </Link>
                      <button onClick={() => handleDelete(p.id, p.name)} className="p-2 rounded-lg hover:bg-danger-subtle text-text-muted hover:text-danger transition-all"><HiOutlineTrash className="w-4 h-4" /></button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Desktop: table */}
          <div className="hidden sm:block bg-bg-card border border-border rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-text-muted uppercase tracking-wider">Produit</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-text-muted uppercase tracking-wider">Catégorie</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-text-muted uppercase tracking-wider">Prix</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-text-muted uppercase tracking-wider">Ventes</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-text-muted uppercase tracking-wider">Statut</th>
                    <th className="text-right px-5 py-3.5 text-xs font-semibold text-text-muted uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <AnimatePresence>
                    {filtered.map((p) => (
                      <motion.tr key={p.id} layout exit={{ opacity: 0 }} className="hover:bg-bg-elevated/30 transition-colors">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <img src={p.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                            <span className="font-medium truncate max-w-[200px]">{p.name}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-bg-elevated text-text-secondary">{p.category}</span>
                        </td>
                        <td className="px-5 py-3.5 font-semibold">{formatPrice(p.price)}</td>
                        <td className="px-5 py-3.5 text-text-muted">{p._count.orderItems}</td>
                        <td className="px-5 py-3.5">
                          {p.featured
                            ? <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-accent-subtle text-accent">En vedette</span>
                            : <span className="text-[11px] px-2.5 py-1 rounded-lg bg-bg-elevated text-text-muted">Standard</span>
                          }
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center justify-end gap-1">
                            <Link href={`/admin/products/${p.id}/edit`}><button className="p-2 rounded-lg hover:bg-bg-elevated text-text-muted hover:text-accent transition-all"><HiOutlinePencil className="w-4 h-4" /></button></Link>
                            <button onClick={() => handleDelete(p.id, p.name)} className="p-2 rounded-lg hover:bg-danger-subtle text-text-muted hover:text-danger transition-all"><HiOutlineTrash className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
