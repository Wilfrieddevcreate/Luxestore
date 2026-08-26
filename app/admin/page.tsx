"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiOutlineCube, HiOutlineUsers, HiOutlineClipboardList, HiOutlineCurrencyDollar, HiOutlinePlus, HiArrowRight, HiOutlineEye } from "react-icons/hi";
import { formatPrice } from "@/lib/utils";

interface Stats { productCount: number; userCount: number; orderCount: number; revenue: number; }
interface Order { id: string; total: number; status: string; createdAt: string; user: { name: string; email: string }; items: Array<{ quantity: number }>; }
interface Product { id: string; name: string; image: string; price: number; category: string; }

const statConfig = [
  { key: "revenue" as const, label: "Chiffre d'affaires", icon: HiOutlineCurrencyDollar, color: "from-emerald-500 to-teal-500", bg: "bg-emerald-500/10 dark:bg-emerald-400/10", text: "text-emerald-600 dark:text-emerald-400", format: "price" },
  { key: "orderCount" as const, label: "Commandes", icon: HiOutlineClipboardList, color: "from-violet-500 to-purple-500", bg: "bg-violet-500/10 dark:bg-violet-400/10", text: "text-violet-600 dark:text-violet-400", format: "number" },
  { key: "productCount" as const, label: "Produits", icon: HiOutlineCube, color: "from-blue-500 to-cyan-500", bg: "bg-blue-500/10 dark:bg-blue-400/10", text: "text-blue-600 dark:text-blue-400", format: "number" },
  { key: "userCount" as const, label: "Utilisateurs", icon: HiOutlineUsers, color: "from-amber-500 to-orange-500", bg: "bg-amber-500/10 dark:bg-amber-400/10", text: "text-amber-600 dark:text-amber-400", format: "number" },
];

const statusMap: Record<string, { label: string; cls: string }> = {
  pending: { label: "En attente", cls: "bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-400" },
  confirmed: { label: "Confirmé", cls: "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400" },
  shipped: { label: "Expédié", cls: "bg-blue-100 text-blue-700 dark:bg-blue-400/10 dark:text-blue-400" },
};

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/admin/stats").then((r) => r.json()).then(setStats);
    fetch("/api/admin/orders").then((r) => r.json()).then((d) => setOrders(d.slice(0, 5)));
    fetch("/api/admin/products").then((r) => r.json()).then((d) => setProducts(d.slice(0, 5)));
  }, []);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Welcome */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold">Bienvenue sur votre dashboard</h2>
        <p className="text-text-secondary text-sm mt-1">Vue d'ensemble de votre boutique LuxeStore</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {statConfig.map((s, i) => (
          <motion.div
            key={s.key}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="bg-bg-card border border-border rounded-2xl p-4 sm:p-5"
          >
            <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${s.bg} flex items-center justify-center mb-3 sm:mb-4`}>
              <s.icon className={`w-4.5 h-4.5 sm:w-5 sm:h-5 ${s.text}`} />
            </div>
            <div className="text-xl sm:text-2xl font-bold leading-none">
              {stats ? (s.format === "price" ? formatPrice(stats[s.key]) : stats[s.key]) : <span className="skeleton inline-block w-16 h-6 rounded" />}
            </div>
            <p className="text-[11px] sm:text-xs text-text-muted mt-1.5">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Two-column layout */}
      <div className="grid lg:grid-cols-5 gap-4 sm:gap-6">
        {/* Recent orders */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-3 bg-bg-card border border-border rounded-2xl"
        >
          <div className="flex items-center justify-between p-4 sm:p-5 border-b border-border">
            <div>
              <h3 className="font-semibold text-sm sm:text-base">Dernières commandes</h3>
              <p className="text-[11px] text-text-muted mt-0.5">Activité récente</p>
            </div>
            <Link href="/admin/orders" className="text-xs font-medium text-accent hover:text-accent-hover flex items-center gap-1 transition-colors">
              Tout voir <HiArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {orders.length === 0 ? (
              <div className="p-8 sm:p-12 text-center text-sm text-text-muted">Aucune commande pour le moment</div>
            ) : (
              orders.map((order) => {
                const st = statusMap[order.status] || statusMap.pending;
                return (
                  <div key={order.id} className="flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3 sm:py-4 hover:bg-bg-elevated/40 transition-colors">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-accent/10 flex items-center justify-center text-text-primary text-xs font-bold shrink-0">
                      {order.user.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-medium truncate">{order.user.name}</p>
                      <p className="text-[10px] sm:text-xs text-text-muted">{order.items.reduce((s, it) => s + it.quantity, 0)} article{order.items.length > 1 ? "s" : ""} · {new Date(order.createdAt).toLocaleDateString("fr-FR")}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs sm:text-sm font-semibold">{formatPrice(order.total)}</p>
                      <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full mt-0.5 ${st.cls}`}>{st.label}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </motion.div>

        {/* Quick actions + top products */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 space-y-4 sm:space-y-6"
        >
          {/* Quick actions */}
          <div className="bg-bg-card border border-border rounded-2xl p-4 sm:p-5">
            <h3 className="font-semibold text-sm sm:text-base mb-3 sm:mb-4">Actions rapides</h3>
            <div className="space-y-2">
              <Link href="/admin/products/new">
                <motion.div whileTap={{ scale: 0.98 }} className="flex items-center gap-3 p-3 rounded-xl bg-accent-subtle hover:bg-accent/10 transition-colors cursor-pointer">
                  <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center"><HiOutlinePlus className="w-4 h-4 text-white" /></div>
                  <div>
                    <p className="text-xs sm:text-sm font-semibold">Ajouter un produit</p>
                    <p className="text-[10px] text-text-muted">Créer une nouvelle fiche</p>
                  </div>
                </motion.div>
              </Link>
              <Link href="/admin/orders">
                <motion.div whileTap={{ scale: 0.98 }} className="flex items-center gap-3 p-3 rounded-xl hover:bg-bg-elevated transition-colors cursor-pointer">
                  <div className="w-8 h-8 rounded-lg bg-bg-elevated flex items-center justify-center"><HiOutlineEye className="w-4 h-4 text-text-secondary" /></div>
                  <div>
                    <p className="text-xs sm:text-sm font-semibold">Voir les commandes</p>
                    <p className="text-[10px] text-text-muted">Consulter l'historique</p>
                  </div>
                </motion.div>
              </Link>
              <Link href="/" target="_blank">
                <motion.div whileTap={{ scale: 0.98 }} className="flex items-center gap-3 p-3 rounded-xl hover:bg-bg-elevated transition-colors cursor-pointer">
                  <div className="w-8 h-8 rounded-lg bg-bg-elevated flex items-center justify-center"><HiArrowRight className="w-4 h-4 text-text-secondary" /></div>
                  <div>
                    <p className="text-xs sm:text-sm font-semibold">Voir la boutique</p>
                    <p className="text-[10px] text-text-muted">Aperçu public du site</p>
                  </div>
                </motion.div>
              </Link>
            </div>
          </div>

          {/* Top products */}
          <div className="bg-bg-card border border-border rounded-2xl p-4 sm:p-5">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <h3 className="font-semibold text-sm sm:text-base">Produits récents</h3>
              <Link href="/admin/products" className="text-[11px] font-medium text-accent">Voir tout</Link>
            </div>
            <div className="space-y-2.5">
              {products.map((p) => (
                <div key={p.id} className="flex items-center gap-3">
                  <img src={p.image} alt="" className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-medium truncate">{p.name}</p>
                    <p className="text-[10px] text-text-muted">{p.category}</p>
                  </div>
                  <span className="text-xs font-semibold shrink-0">{formatPrice(p.price)}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
