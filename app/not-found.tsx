"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HiOutlineHome, HiOutlineShoppingBag, HiOutlineSearch } from "react-icons/hi";
import Logo from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute -top-40 -right-40 w-[400px] h-[400px] rounded-full bg-accent/10 blur-[120px]" />
      <div className="absolute -bottom-40 -left-40 w-[300px] h-[300px] rounded-full bg-accent/5 blur-[100px]" />

      <div className="relative z-10 text-center max-w-md">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Logo size={48} className="mx-auto" />
        </motion.div>

        {/* 404 number */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, type: "spring" }}
          className="text-[8rem] sm:text-[10rem] font-extrabold leading-none text-accent/10 select-none"
        >
          404
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="-mt-8 sm:-mt-12"
        >
          <h1 className="text-2xl sm:text-3xl font-bold mb-3">Page introuvable</h1>
          <p className="text-text-secondary text-sm sm:text-base mb-10 max-w-sm mx-auto">
            La page que vous recherchez n'existe pas ou a été déplacée.
            Pas de panique, retournez à la boutique !
          </p>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 justify-center mb-12"
        >
          <Link href="/">
            <motion.button
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-xl text-sm font-semibold transition-colors"
            >
              <HiOutlineHome className="w-4 h-4" />
              Retour à l'accueil
            </motion.button>
          </Link>
          <Link href="/shop">
            <motion.button
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 border border-border rounded-xl text-sm font-medium hover:bg-bg-elevated transition-all"
            >
              <HiOutlineShoppingBag className="w-4 h-4" />
              Voir la boutique
            </motion.button>
          </Link>
        </motion.div>

        {/* Quick links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap gap-2 justify-center"
        >
          {[
            { href: "/shop?category=Audio", label: "Audio" },
            { href: "/shop?category=Accessories", label: "Accessoires" },
            { href: "/shop?category=Wearables", label: "Montres" },
            { href: "/contact", label: "Contact" },
          ].map((link) => (
            <Link key={link.href} href={link.href}>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-bg-card border border-border text-xs text-text-secondary hover:text-accent hover:border-accent/30 transition-all">
                <HiOutlineSearch className="w-3 h-3" />
                {link.label}
              </span>
            </Link>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
