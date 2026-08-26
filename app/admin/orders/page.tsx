"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineClipboardList } from "react-icons/hi";
import { formatPrice } from "@/lib/utils";

interface Order {
  id: string;
  total: number;
  status: string;
  address: string;
  city: string;
  zip: string;
  createdAt: string;
  user: { name: string; email: string };
  items: Array<{ quantity: number; price: number; product: { name: string } }>;
}

const statusMap: Record<string, { label: string; cls: string }> = {
  pending: { label: "En attente", cls: "bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-400" },
  confirmed: { label: "Confirmé", cls: "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400" },
  shipped: { label: "Expédié", cls: "bg-blue-100 text-blue-700 dark:bg-blue-400/10 dark:text-blue-400" },
  delivered: { label: "Livré", cls: "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400" },
};

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/orders").then((r) => r.json()).then((d) => { setOrders(d); setLoading(false); });
  }, []);

  return (
    <div className="space-y-6">
      <p className="text-text-secondary text-sm">{orders.length} commande{orders.length !== 1 ? "s" : ""} au total</p>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-bg-card border border-border rounded-xl p-4">
              <div className="flex gap-3"><div className="skeleton w-10 h-10 rounded-full" /><div className="flex-1 space-y-2"><div className="skeleton h-4 w-1/2 rounded" /><div className="skeleton h-3 w-1/3 rounded" /></div></div>
            </div>
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-bg-card border border-border rounded-2xl p-12 sm:p-16 text-center">
          <div className="w-14 h-14 rounded-2xl bg-bg-elevated flex items-center justify-center mx-auto mb-3">
            <HiOutlineClipboardList className="w-7 h-7 text-text-muted" />
          </div>
          <p className="font-semibold">Aucune commande</p>
          <p className="text-sm text-text-muted mt-1">Les commandes apparaîtront ici</p>
        </div>
      ) : (
        <>
          {/* Mobile cards */}
          <div className="sm:hidden space-y-2">
            {orders.map((order, i) => {
              const st = statusMap[order.status] || statusMap.pending;
              const itemCount = order.items.reduce((s, it) => s + it.quantity, 0);
              return (
                <motion.div key={order.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} className="bg-bg-card border border-border rounded-xl p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center text-xs font-bold shrink-0">
                        {order.user.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate">{order.user.name}</p>
                        <p className="text-[11px] text-text-muted truncate">{order.user.email}</p>
                      </div>
                    </div>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${st.cls}`}>{st.label}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-text-muted">{itemCount} article{itemCount > 1 ? "s" : ""} · {new Date(order.createdAt).toLocaleDateString("fr-FR")}</span>
                    <span className="font-bold">{formatPrice(order.total)}</span>
                  </div>
                  {/* Items preview */}
                  <div className="mt-2 pt-2 border-t border-border">
                    {order.items.slice(0, 2).map((it, idx) => (
                      <p key={idx} className="text-[11px] text-text-muted truncate">{it.quantity}x {it.product.name}</p>
                    ))}
                    {order.items.length > 2 && <p className="text-[11px] text-text-muted">+{order.items.length - 2} autre{order.items.length - 2 > 1 ? "s" : ""}</p>}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Desktop table */}
          <div className="hidden sm:block bg-bg-card border border-border rounded-2xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-text-muted uppercase tracking-wider">Client</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-text-muted uppercase tracking-wider">Articles</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-text-muted uppercase tracking-wider">Total</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-text-muted uppercase tracking-wider">Statut</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-text-muted uppercase tracking-wider">Adresse</th>
                  <th className="text-right px-5 py-3.5 text-xs font-semibold text-text-muted uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {orders.map((order, i) => {
                  const st = statusMap[order.status] || statusMap.pending;
                  const itemCount = order.items.reduce((s, it) => s + it.quantity, 0);
                  return (
                    <motion.tr key={order.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="hover:bg-bg-elevated/30 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-[11px] font-bold shrink-0">
                            {order.user.name.charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium truncate">{order.user.name}</p>
                            <p className="text-[11px] text-text-muted truncate">{order.user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-text-secondary">{itemCount} article{itemCount > 1 ? "s" : ""}</td>
                      <td className="px-5 py-3.5 font-semibold">{formatPrice(order.total)}</td>
                      <td className="px-5 py-3.5"><span className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg ${st.cls}`}>{st.label}</span></td>
                      <td className="px-5 py-3.5 text-text-muted text-xs truncate max-w-[180px]">{order.address}, {order.city} {order.zip}</td>
                      <td className="px-5 py-3.5 text-right text-text-muted text-xs">{new Date(order.createdAt).toLocaleDateString("fr-FR")}</td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
