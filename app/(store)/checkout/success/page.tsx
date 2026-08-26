"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiOutlineCheck, HiOutlineShoppingBag, HiOutlineExclamation } from "react-icons/hi";
import { formatPrice } from "@/lib/utils";

interface OrderItem {
  quantity: number;
  price: number;
  product: { name: string; image: string };
}

interface Order {
  id: string;
  total: number;
  status: string;
  items: OrderItem[];
}

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const orderId = searchParams.get("orderId");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(!!sessionId || !!orderId);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Stripe: confirm session + clear cart
    if (sessionId) {
      fetch("/api/checkout/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId }),
      })
        .then((r) => r.json())
        .then((data) => {
          if (data.order) {
            setOrder(data.order);
            // Clear cart AFTER Stripe confirmation succeeds
            localStorage.removeItem("luxe-cart");
            sessionStorage.removeItem("luxe-checkout-pending");
          } else if (data.error) {
            setError(data.error);
          }
        })
        .catch(() => setError("Erreur de confirmation"))
        .finally(() => setLoading(false));
      return;
    }

    // Kkiapay/Demo: fetch order by ID
    if (orderId) {
      fetch("/api/checkout/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId }),
      })
        .then((r) => r.json())
        .then((data) => {
          if (data.order) setOrder(data.order);
        })
        .catch(() => {})
        .finally(() => setLoading(false));
      return;
    }

    setLoading(false);
  }, [sessionId, orderId]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-accent/30 border-t-accent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-text-secondary">Confirmation du paiement en cours...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-warning-subtle flex items-center justify-center mx-auto mb-6">
            <HiOutlineExclamation className="w-10 h-10 text-warning" />
          </div>
          <h1 className="text-2xl font-bold mb-3">Problème de confirmation</h1>
          <p className="text-text-secondary text-sm mb-8">{error}</p>
          <Link href="/account">
            <button className="bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-xl text-sm font-semibold transition-colors">
              Voir mes commandes
            </button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-[70vh] sm:min-h-[80vh] flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md w-full">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-success-subtle flex items-center justify-center mx-auto mb-6 sm:mb-8"
        >
          <HiOutlineCheck className="w-10 h-10 sm:w-12 sm:h-12 text-success" />
        </motion.div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-3">Commande confirmée !</h1>
        <p className="text-text-secondary text-sm sm:text-base mb-6">
          Merci pour votre achat. Un email de confirmation vous a été envoyé.
        </p>

        {/* Résumé de la commande */}
        {order && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-bg-card border border-border rounded-2xl p-4 sm:p-5 mb-6 text-left"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono text-text-muted">#{order.id.slice(-8)}</span>
              <span className="text-sm font-bold">{formatPrice(order.total)}</span>
            </div>
            <div className="space-y-2">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <img src={item.product.image} alt={item.product.name} className="w-10 h-10 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-medium truncate">{item.product.name}</p>
                    <p className="text-[10px] text-text-muted">x{item.quantity}</p>
                  </div>
                  <span className="text-xs font-medium">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/account">
            <motion.button whileTap={{ scale: 0.97 }} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-xl text-sm font-semibold transition-colors">
              <HiOutlineShoppingBag className="w-4 h-4" />
              Mes commandes
            </motion.button>
          </Link>
          <Link href="/shop">
            <motion.button whileTap={{ scale: 0.97 }} className="w-full sm:w-auto px-6 py-3 border border-border rounded-xl text-sm font-medium hover:bg-bg-elevated transition-all">
              Continuer mes achats
            </motion.button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}
