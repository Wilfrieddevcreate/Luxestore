"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiOutlineShoppingBag, HiOutlineLogout, HiOutlineHeart, HiOutlineCog, HiArrowRight, HiHeart, HiOutlineShoppingCart } from "react-icons/hi";
import { formatPrice } from "@/lib/utils";
import ProductCard from "@/components/ProductCard";

interface User { id: string; name: string; email: string; role: string; }
interface Order {
  id: string;
  total: number;
  status: string;
  createdAt: string;
  items: Array<{ quantity: number; price: number; product: { name: string; image: string } }>;
}
interface FavProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}
interface FavItem {
  id: string;
  product: FavProduct;
}

const statusLabel: Record<string, string> = {
  pending: "En attente",
  confirmed: "Confirmé",
  shipped: "Expédié",
  delivered: "Livré",
};

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [favorites, setFavorites] = useState<FavItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"favorites" | "orders">("favorites");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then(async (data) => {
        if (!data.user) {
          router.push("/auth/login");
          return;
        }
        setUser(data.user);

        const [ordersRes, favsRes] = await Promise.all([
          fetch("/api/account/orders"),
          fetch("/api/favorites"),
        ]);
        const ordersData = await ordersRes.json();
        const favsData = await favsRes.json();
        setOrders(ordersData);
        setFavorites(favsData.favorites || []);
      })
      .finally(() => setLoading(false));
  }, [router]);

  function logout() {
    document.cookie = "token=; Path=/; Max-Age=0";
    router.push("/auth/login");
  }

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="space-y-4">
          <div className="skeleton h-28 w-full rounded-2xl" />
          <div className="skeleton h-12 w-64 rounded-xl" />
          <div className="skeleton h-64 w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Profile header */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="bg-bg-card border border-border rounded-2xl p-5 sm:p-8 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-accent flex items-center justify-center text-white text-2xl sm:text-3xl font-bold shadow-lg shadow-accent/20 shrink-0">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-xl sm:text-2xl font-bold">{user.name}</h1>
              {user.role === "admin" && (
                <span className="text-[11px] font-semibold text-accent bg-accent-subtle px-2 py-0.5 rounded-full">Admin</span>
              )}
            </div>
            <p className="text-text-secondary text-sm">{user.email}</p>
          </div>
          <div className="flex gap-2 sm:flex-col">
            {user.role === "admin" && (
              <Link href="/admin">
                <motion.button whileTap={{ scale: 0.97 }} className="flex items-center gap-2 px-4 py-2.5 bg-accent hover:bg-accent-hover text-white rounded-xl text-xs sm:text-sm font-semibold transition-colors">
                  <HiOutlineCog className="w-4 h-4" />
                  <span className="hidden sm:inline">Admin</span>
                </motion.button>
              </Link>
            )}
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2.5 border border-border hover:bg-danger-subtle hover:text-danger hover:border-danger/30 rounded-xl text-xs sm:text-sm font-medium transition-all"
            >
              <HiOutlineLogout className="w-4 h-4" />
              <span className="hidden sm:inline">Déconnexion</span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Quick actions */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-3 gap-3 mb-8">
        <Link href="/shop">
          <div className="bg-bg-card border border-border rounded-xl p-4 hover:border-accent/30 hover:shadow-md transition-all text-center">
            <HiOutlineShoppingBag className="w-5 h-5 text-accent mx-auto mb-2" />
            <p className="text-xs sm:text-sm font-medium">Boutique</p>
          </div>
        </Link>
        <Link href="/cart">
          <div className="bg-bg-card border border-border rounded-xl p-4 hover:border-accent/30 hover:shadow-md transition-all text-center">
            <HiOutlineShoppingCart className="w-5 h-5 text-accent mx-auto mb-2" />
            <p className="text-xs sm:text-sm font-medium">Panier</p>
          </div>
        </Link>
        <Link href="/shop">
          <div className="bg-bg-card border border-border rounded-xl p-4 hover:border-accent/30 hover:shadow-md transition-all text-center">
            <HiArrowRight className="w-5 h-5 text-text-muted mx-auto mb-2" />
            <p className="text-xs sm:text-sm font-medium">Explorer</p>
          </div>
        </Link>
      </motion.div>

      {/* Tabs */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <div className="flex gap-1 bg-bg-elevated rounded-xl p-1 mb-6 w-fit">
          <button
            onClick={() => setTab("favorites")}
            className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
              tab === "favorites" ? "bg-bg-card text-text-primary shadow-sm" : "text-text-muted hover:text-text-secondary"
            }`}
          >
            <HiHeart className={`w-4 h-4 ${tab === "favorites" ? "text-danger" : ""}`} />
            Favoris
            {favorites.length > 0 && (
              <span className="text-[10px] font-bold bg-danger/10 text-danger px-1.5 py-0.5 rounded-full">{favorites.length}</span>
            )}
          </button>
          <button
            onClick={() => setTab("orders")}
            className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
              tab === "orders" ? "bg-bg-card text-text-primary shadow-sm" : "text-text-muted hover:text-text-secondary"
            }`}
          >
            <HiOutlineShoppingBag className={`w-4 h-4 ${tab === "orders" ? "text-accent" : ""}`} />
            Commandes
            {orders.length > 0 && (
              <span className="text-[10px] font-bold bg-accent-subtle text-accent px-1.5 py-0.5 rounded-full">{orders.length}</span>
            )}
          </button>
        </div>

        {/* Favorites tab */}
        {tab === "favorites" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {favorites.length === 0 ? (
              <div className="bg-bg-card border border-border rounded-2xl p-10 sm:p-16 text-center">
                <HiOutlineHeart className="w-10 h-10 text-text-muted mx-auto mb-3" />
                <p className="font-semibold mb-1">Aucun favori</p>
                <p className="text-sm text-text-muted mb-6">Ajoutez des produits à vos favoris en cliquant sur le cœur.</p>
                <Link href="/shop">
                  <motion.button whileTap={{ scale: 0.97 }} className="bg-accent hover:bg-accent-hover text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors">
                    Explorer la boutique
                  </motion.button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
                {favorites.map((fav, i) => (
                  <ProductCard key={fav.id} {...fav.product} index={i} />
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Orders tab */}
        {tab === "orders" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {orders.length === 0 ? (
              <div className="bg-bg-card border border-border rounded-2xl p-10 sm:p-16 text-center">
                <HiOutlineShoppingBag className="w-10 h-10 text-text-muted mx-auto mb-3" />
                <p className="font-semibold mb-1">Aucune commande</p>
                <p className="text-sm text-text-muted mb-6">Vous n'avez pas encore passé de commande.</p>
                <Link href="/shop">
                  <motion.button whileTap={{ scale: 0.97 }} className="bg-accent hover:bg-accent-hover text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors">
                    Découvrir la boutique
                  </motion.button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => (
                  <div key={order.id} className="bg-bg-card border border-border rounded-xl p-4 sm:p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-xs font-mono text-text-muted">#{order.id.slice(-8)}</span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-accent-subtle text-accent">{statusLabel[order.status] || order.status}</span>
                        </div>
                        <p className="text-[11px] text-text-muted">{new Date(order.createdAt).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</p>
                      </div>
                      <span className="text-sm sm:text-base font-bold">{formatPrice(order.total)}</span>
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="shrink-0 flex items-center gap-2 bg-bg-elevated rounded-lg p-2 pr-3">
                          <img src={item.product.image} alt="" className="w-8 h-8 rounded object-cover" />
                          <div className="min-w-0">
                            <p className="text-[11px] font-medium truncate max-w-[120px]">{item.product.name}</p>
                            <p className="text-[10px] text-text-muted">x{item.quantity}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
