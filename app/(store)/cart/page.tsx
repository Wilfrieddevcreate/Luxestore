"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineTrash, HiMinus, HiPlus, HiArrowRight, HiOutlineShoppingBag, HiOutlineLockClosed, HiOutlineTruck } from "react-icons/hi";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, count } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  // Show skeleton until hydrated to avoid SSR mismatch
  if (!mounted) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="skeleton h-10 w-40 rounded-xl mb-8" />
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <div key={i} className="skeleton h-28 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (count === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12 sm:py-24">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-bg-deep flex items-center justify-center mx-auto mb-6 sm:mb-8">
            <HiOutlineShoppingBag className="w-8 h-8 sm:w-10 sm:h-10 text-text-muted" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-3">Votre panier est vide</h1>
          <p className="text-text-secondary text-sm sm:text-base mb-8 sm:mb-10 max-w-sm mx-auto px-4">
            Découvrez nos produits premium et trouvez l'article parfait.
          </p>
          <Link href="/shop">
            <motion.button
              whileTap={{ scale: 0.97 }}
              className="group bg-text-primary text-text-inverse px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold text-sm inline-flex items-center gap-3 relative overflow-hidden active:scale-[0.97]"
            >
              <span className="relative z-10 flex items-center gap-3">
                Explorer la boutique <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 sm:mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Panier</h1>
        <p className="text-text-secondary text-sm mt-1">{count} article{count > 1 ? "s" : ""}</p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6 lg:gap-12">
        {/* Items */}
        <div className="lg:col-span-2 space-y-3">
          <AnimatePresence>
            {items.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -150, transition: { duration: 0.25 } }}
                transition={{ delay: i * 0.04 }}
                className="group bg-bg-card rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-border hover:border-border-strong transition-colors"
              >
                <div className="flex gap-3 sm:gap-5">
                  <Link href={`/product/${item.id}`} className="shrink-0">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg sm:rounded-xl overflow-hidden bg-bg-deep">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <Link href={`/product/${item.id}`}>
                        <h3 className="font-semibold text-sm sm:text-base hover:text-accent transition-colors line-clamp-1">{item.name}</h3>
                      </Link>
                      <p className="text-accent font-bold text-sm mt-0.5">{formatPrice(item.price)}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2 sm:mt-3">
                      <div className="flex items-center border border-border rounded-lg overflow-hidden">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center hover:bg-bg-elevated transition-colors active:scale-95">
                          <HiMinus className="w-3 h-3" />
                        </button>
                        <span className="w-8 h-8 flex items-center justify-center text-xs font-semibold border-x border-border">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center hover:bg-bg-elevated transition-colors active:scale-95">
                          <HiPlus className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2 sm:gap-3">
                        <button onClick={() => removeItem(item.id)} className="p-2 text-text-muted hover:text-danger hover:bg-danger-subtle rounded-lg transition-all active:scale-90">
                          <HiOutlineTrash className="w-4 h-4" />
                        </button>
                        <span className="font-bold text-sm">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="lg:sticky lg:top-24 h-fit">
          <div className="bg-bg-card rounded-2xl p-5 sm:p-6 border border-border">
            <h2 className="text-base sm:text-lg font-bold mb-5 sm:mb-6">Résumé</h2>
            <div className="space-y-2.5 sm:space-y-3 mb-5 sm:mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Sous-total</span>
                <span className="font-medium">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Livraison</span>
                <span className="text-success font-semibold">Gratuite</span>
              </div>
              <div className="border-t border-border pt-3 sm:pt-4 flex justify-between text-base sm:text-lg font-bold">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <Link href="/checkout">
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="w-full bg-text-primary text-text-inverse py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-semibold text-sm flex items-center justify-center gap-3 relative overflow-hidden group active:scale-[0.98]"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Passer commande <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.button>
            </Link>

            <div className="flex items-center justify-center gap-4 sm:gap-5 mt-4 sm:mt-5 text-[10px] text-text-muted">
              <span className="flex items-center gap-1.5"><HiOutlineLockClosed className="w-3 h-3" /> Paiement sécurisé</span>
              <span className="flex items-center gap-1.5"><HiOutlineTruck className="w-3 h-3" /> Retour gratuit</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
