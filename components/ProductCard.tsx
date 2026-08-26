"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { HiOutlineShoppingBag, HiOutlineHeart, HiHeart } from "react-icons/hi";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import { useFavorites } from "@/hooks/useFavorites";
import { showToast } from "@/components/ToastContainer";
import { useRef, useEffect, useState } from "react";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  index?: number;
}

export default function ProductCard({ id, name, price, image, category, index = 0 }: ProductCardProps) {
  const { addItem } = useCart();
  const { isFav, toggle } = useFavorites();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const favorited = isFav(id);

  useEffect(() => {
    setIsTouchDevice("ontouchstart" in window || navigator.maxTouchPoints > 0);
  }, []);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 300, damping: 30 });

  function handleMouseMove(e: React.MouseEvent) {
    if (isTouchDevice || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addItem({ id, name, price, image });
    showToast(`${name} ajouté au panier`);
  }

  async function handleFav(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const success = await toggle(id);
    if (!success) {
      showToast("Connectez-vous pour ajouter aux favoris", "info");
      return;
    }
    showToast(favorited ? "Retiré des favoris" : "Ajouté aux favoris");
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <Link href={`/product/${id}`} className="group block">
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={isTouchDevice ? {} : { rotateX, rotateY, transformPerspective: 800 }}
          className="relative"
        >
          {/* Image */}
          <div className="relative overflow-hidden rounded-2xl bg-bg-deep aspect-[3/4] mb-3 sm:mb-4">
            <img src={image} alt={name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />

            {/* Hover overlay — desktop */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden sm:block" />

            {/* Category */}
            <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
              <span className="glass-strong text-[10px] sm:text-[11px] font-semibold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-text-primary">
                {category}
              </span>
            </div>

            {/* Favorite button — always visible */}
            <button
              onClick={handleFav}
              className={`absolute top-2 sm:top-3 right-2 sm:right-3 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all active:scale-90 ${
                favorited
                  ? "bg-danger-subtle text-danger"
                  : "glass-strong text-text-primary hover:text-danger"
              }`}
            >
              {favorited
                ? <HiHeart className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                : <HiOutlineHeart className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              }
            </button>

            {/* Add to cart — always visible on mobile, hover on desktop */}
            <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 sm:opacity-0 sm:group-hover:opacity-100 sm:translate-y-2 sm:group-hover:translate-y-0 transition-all duration-300">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleAdd}
                className="w-9 h-9 sm:w-auto sm:h-auto sm:px-4 sm:py-2.5 bg-bg-card dark:bg-bg-elevated text-text-primary rounded-full flex items-center justify-center sm:gap-2 shadow-xl hover:bg-accent hover:text-white dark:hover:text-white transition-colors text-xs font-semibold border border-border"
              >
                <HiOutlineShoppingBag className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                <span className="hidden sm:inline">Ajouter</span>
              </motion.button>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-1 px-0.5">
            <h3 className="font-semibold text-xs sm:text-sm leading-snug group-hover:text-accent transition-colors line-clamp-1">
              {name}
            </h3>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-sm sm:text-base font-bold">{formatPrice(price)}</span>
              <span className="text-[10px] sm:text-xs text-text-muted line-through">{formatPrice(price * 1.2)}</span>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
