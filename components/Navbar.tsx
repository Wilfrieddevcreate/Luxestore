"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import { HiOutlineShoppingBag, HiOutlineUser, HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { HiMoon, HiSun } from "react-icons/hi2";
import { useCart } from "@/hooks/useCart";
import SearchPalette from "@/components/SearchPalette";
import Logo from "@/components/Logo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const { count } = useCart();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 20));

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const isDark = stored === "dark" || (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  function toggleTheme() {
    const n = !dark;
    setDark(n);
    document.documentElement.classList.toggle("dark", n);
    localStorage.setItem("theme", n ? "dark" : "light");
  }

  const navLinks = [
    { href: "/", label: "Accueil" },
    { href: "/shop", label: "Boutique" },
    { href: "/about", label: "À propos" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-bg/85 dark:bg-bg/95 backdrop-blur-xl border-b border-border shadow-sm"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-[72px]">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <Logo size={32} className="sm:w-9 sm:h-9 shadow-md shadow-accent-glow" />
              <span className="text-base sm:text-lg font-bold tracking-tight">
                Luxe<span className="text-accent">Store</span>
              </span>
            </Link>

            {/* Desktop nav — clean links, no background pill */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-0.5 sm:gap-1">
              {/* Search palette */}
              <SearchPalette />

              {/* Theme toggle */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-bg-elevated/60 transition-colors"
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait">
                  {dark ? (
                    <motion.div key="sun" initial={{ rotate: -90, scale: 0 }} animate={{ rotate: 0, scale: 1 }} exit={{ rotate: 90, scale: 0 }} transition={{ duration: 0.2 }}>
                      <HiSun className="w-[18px] h-[18px] text-amber-400" />
                    </motion.div>
                  ) : (
                    <motion.div key="moon" initial={{ rotate: 90, scale: 0 }} animate={{ rotate: 0, scale: 1 }} exit={{ rotate: -90, scale: 0 }} transition={{ duration: 0.2 }}>
                      <HiMoon className="w-[18px] h-[18px]" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* User */}
              <Link
                href="/account"
                className="hidden sm:flex w-10 h-10 rounded-full items-center justify-center hover:bg-bg-elevated/60 transition-colors"
                aria-label="Account"
              >
                <HiOutlineUser className="w-[18px] h-[18px]" />
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                className="relative w-10 h-10 rounded-full flex items-center justify-center hover:bg-bg-elevated/60 transition-colors"
                aria-label="Cart"
              >
                <HiOutlineShoppingBag className="w-[18px] h-[18px]" />
                <AnimatePresence>
                  {count > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute top-0.5 right-0.5 bg-accent text-white text-[9px] font-bold min-w-[16px] h-4 rounded-full flex items-center justify-center px-1 shadow-lg"
                    >
                      {count > 9 ? "9+" : count}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>

              {/* Mobile menu trigger */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileOpen(true)}
                className="md:hidden w-10 h-10 rounded-full flex items-center justify-center hover:bg-bg-elevated/60 transition-colors"
                aria-label="Menu"
              >
                <HiOutlineMenu className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/25 backdrop-blur-sm z-50 md:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed top-0 right-0 bottom-0 w-[280px] max-w-[85vw] bg-bg z-50 md:hidden border-l border-border shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <span className="text-sm font-semibold">Menu</span>
                <button onClick={() => setMobileOpen(false)} className="p-2 -mr-2 rounded-lg hover:bg-bg-elevated transition-colors">
                  <HiOutlineX className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 p-4 space-y-1">
                {navLinks.map((link, i) => (
                  <motion.div key={link.href} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.05 }}>
                    <Link href={link.href} onClick={() => setMobileOpen(false)} className="flex items-center px-4 py-3.5 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-bg-elevated rounded-xl transition-all active:scale-[0.98]">
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
                  <Link href="/account" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-4 py-3.5 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-bg-elevated rounded-xl transition-all active:scale-[0.98]">
                    <HiOutlineUser className="w-5 h-5" />
                    Mon compte
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
