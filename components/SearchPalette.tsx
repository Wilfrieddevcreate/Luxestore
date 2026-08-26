"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineSearch, HiOutlineCube, HiOutlineArrowRight } from "react-icons/hi";
import { formatPrice } from "@/lib/utils";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

const quickLinks = [
  { label: "Boutique", href: "/shop" },
  { label: "Audio", href: "/shop?category=Audio" },
  { label: "Accessoires", href: "/shop?category=Accessories" },
  { label: "Mon compte", href: "/account" },
  { label: "Contact", href: "/contact" },
];

export default function SearchPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Cmd+K / Ctrl+K to open
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // Focus input when opened
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery("");
      setResults([]);
      setSelected(0);
    }
  }, [open]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Debounced search
  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    setLoading(true);
    const timeout = setTimeout(async () => {
      const res = await fetch(`/api/products?search=${encodeURIComponent(query)}&limit=6`);
      const data = await res.json();
      setResults(data.products || []);
      setLoading(false);
      setSelected(0);
    }, 200);
    return () => clearTimeout(timeout);
  }, [query]);

  const allItems = query.trim()
    ? results.map((p) => ({ type: "product" as const, ...p }))
    : quickLinks.map((l) => ({ type: "link" as const, ...l }));

  const navigate = useCallback((href: string) => {
    setOpen(false);
    router.push(href);
  }, [router]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((s) => Math.min(s + 1, allItems.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter" && allItems[selected]) {
      e.preventDefault();
      const item = allItems[selected];
      if (item.type === "product") navigate(`/product/${item.id}`);
      else navigate(item.href);
    }
  }

  return (
    <>
      {/* Trigger button for Navbar */}
      <button
        onClick={() => setOpen(true)}
        className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border text-text-muted text-xs hover:border-border-strong hover:text-text-secondary transition-all"
      >
        <HiOutlineSearch className="w-3.5 h-3.5" />
        Rechercher...
        <kbd className="ml-2 px-1.5 py-0.5 rounded bg-bg-elevated text-[10px] font-mono border border-border">
          ⌘K
        </kbd>
      </button>

      {/* Mobile trigger */}
      <button
        onClick={() => setOpen(true)}
        className="md:hidden w-10 h-10 rounded-full flex items-center justify-center hover:bg-bg-elevated/60 transition-colors"
        aria-label="Search"
      >
        <HiOutlineSearch className="w-[18px] h-[18px]" />
      </button>

      {/* Palette overlay */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
            />
            <div className="fixed inset-0 z-[60] flex items-start justify-center pt-[15vh] sm:pt-[20vh] px-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.15 }}
                className="w-full max-w-lg bg-bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
              >
                {/* Search input */}
                <div className="flex items-center gap-3 px-4 sm:px-5 border-b border-border">
                  <HiOutlineSearch className="w-5 h-5 text-text-muted shrink-0" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Rechercher un produit, une page..."
                    className="flex-1 py-4 bg-transparent text-sm outline-none placeholder:text-text-muted"
                  />
                  <kbd className="hidden sm:inline px-1.5 py-0.5 rounded bg-bg-elevated text-[10px] font-mono text-text-muted border border-border">
                    ESC
                  </kbd>
                </div>

                {/* Results */}
                <div className="max-h-[50vh] overflow-y-auto p-2">
                  {loading ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="w-5 h-5 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
                    </div>
                  ) : query.trim() && results.length === 0 ? (
                    <div className="text-center py-8 text-sm text-text-muted">
                      Aucun résultat pour « {query} »
                    </div>
                  ) : (
                    <>
                      {!query.trim() && (
                        <p className="px-3 pt-2 pb-1 text-[10px] font-semibold text-text-muted uppercase tracking-widest">
                          Accès rapide
                        </p>
                      )}
                      {query.trim() && results.length > 0 && (
                        <p className="px-3 pt-2 pb-1 text-[10px] font-semibold text-text-muted uppercase tracking-widest">
                          Produits
                        </p>
                      )}
                      {allItems.map((item, i) => (
                        <button
                          key={item.type === "product" ? item.id : item.label}
                          onClick={() => {
                            if (item.type === "product") navigate(`/product/${item.id}`);
                            else navigate(item.href);
                          }}
                          onMouseEnter={() => setSelected(i)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                            selected === i ? "bg-accent/10 text-accent" : "hover:bg-bg-elevated"
                          }`}
                        >
                          {item.type === "product" ? (
                            <>
                              <img src={item.image} alt="" className="w-10 h-10 rounded-lg object-cover shrink-0" />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">{item.name}</p>
                                <p className="text-xs text-text-muted">{item.category} · {formatPrice(item.price)}</p>
                              </div>
                              <HiOutlineArrowRight className="w-4 h-4 text-text-muted shrink-0" />
                            </>
                          ) : (
                            <>
                              <div className="w-10 h-10 rounded-lg bg-bg-elevated flex items-center justify-center shrink-0">
                                <HiOutlineCube className="w-4 h-4 text-text-muted" />
                              </div>
                              <span className="text-sm font-medium flex-1">{item.label}</span>
                              <HiOutlineArrowRight className="w-4 h-4 text-text-muted shrink-0" />
                            </>
                          )}
                        </button>
                      ))}
                    </>
                  )}
                </div>

                {/* Footer hint */}
                <div className="px-4 py-2.5 border-t border-border flex items-center gap-4 text-[10px] text-text-muted">
                  <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 rounded bg-bg-elevated border border-border font-mono">&uarr;</kbd><kbd className="px-1 py-0.5 rounded bg-bg-elevated border border-border font-mono">&darr;</kbd> Naviguer</span>
                  <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 rounded bg-bg-elevated border border-border font-mono">&#9166;</kbd> Ouvrir</span>
                  <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 rounded bg-bg-elevated border border-border font-mono">Esc</kbd> Fermer</span>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
