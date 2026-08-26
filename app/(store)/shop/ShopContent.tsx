"use client";

import { useEffect, useState, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import { ProductGridSkeleton } from "@/components/Skeleton";
import { HiOutlineSearch, HiOutlineX, HiOutlineAdjustments, HiChevronLeft, HiChevronRight, HiOutlineMusicNote, HiOutlineDesktopComputer, HiOutlineClock, HiOutlineHome, HiOutlineHeart, HiOutlineSparkles, HiOutlineEmojiSad } from "react-icons/hi";
import { formatPrice } from "@/lib/utils";
import type { ComponentType } from "react";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

const ITEMS_PER_PAGE = 30;

const categories: Array<{ value: string; label: string; icon: ComponentType<{ className?: string }> }> = [
  { value: "all", label: "Tout", icon: HiOutlineSparkles },
  { value: "Audio", label: "Audio", icon: HiOutlineMusicNote },
  { value: "Accessories", label: "Accessoires", icon: HiOutlineDesktopComputer },
  { value: "Wearables", label: "Montres", icon: HiOutlineClock },
  { value: "Home", label: "Maison", icon: HiOutlineHome },
  { value: "Lifestyle", label: "Lifestyle", icon: HiOutlineHeart },
];

const sortOptions = [
  { value: "newest", label: "Plus récents" },
  { value: "price_asc", label: "Prix ↑" },
  { value: "price_desc", label: "Prix ↓" },
  { value: "name", label: "A-Z" },
];

export default function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCategory = searchParams.get("category") || "all";
  const initialPage = Number(searchParams.get("page")) || 1;

  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("newest");
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState(500);
  const [page, setPage] = useState(initialPage);
  const [showFilters, setShowFilters] = useState(false);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (sort !== "newest") params.set("sort", sort);
    if (search) params.set("search", search);
    params.set("page", String(page));
    params.set("limit", String(ITEMS_PER_PAGE));

    const res = await fetch(`/api/products?${params}`);
    const data = await res.json();

    // Client-side price filter
    const filtered = data.products.filter((p: Product) => p.price <= maxPrice);
    setProducts(filtered);
    setPagination(data.pagination);
    setLoading(false);

    // Scroll to top on page change
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [category, sort, search, maxPrice, page]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  // Reset to page 1 when filters change
  useEffect(() => { setPage(1); }, [category, sort, search, maxPrice]);

  // Lock scroll when mobile filter is open
  useEffect(() => {
    if (typeof window === "undefined") return;
    const isMobile = window.innerWidth < 640;
    document.body.style.overflow = showFilters && isMobile ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [showFilters]);

  const activeFilters = (category !== "all" ? 1 : 0) + (maxPrice < 500 ? 1 : 0) + (search ? 1 : 0);
  const totalPages = pagination?.totalPages || 1;

  function goToPage(p: number) {
    if (p < 1 || p > totalPages) return;
    setPage(p);
  }

  // Generate page numbers to show
  function getPageNumbers(): (number | "...")[] {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages: (number | "...")[] = [];
    if (page <= 3) {
      pages.push(1, 2, 3, 4, "...", totalPages);
    } else if (page >= totalPages - 2) {
      pages.push(1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(1, "...", page - 1, page, page + 1, "...", totalPages);
    }
    return pages;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} className="mb-6 sm:mb-10">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-1">Boutique</h1>
        <p className="text-text-secondary text-sm">
          {pagination ? `${pagination.total} produit${pagination.total !== 1 ? "s" : ""}` : "Chargement..."}
        </p>
      </motion.div>

      {/* Search + sort + filter toggle */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex gap-2 sm:gap-3 mb-4 sm:mb-6">
        <div className="relative flex-1 min-w-0">
          <HiOutlineSearch className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
          <input
            type="text"
            placeholder="Rechercher..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 sm:pl-11 pr-8 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl border border-border bg-bg-card text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all placeholder:text-text-muted"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-bg-elevated transition-colors">
              <HiOutlineX className="w-3.5 h-3.5 text-text-muted" />
            </button>
          )}
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="hidden sm:block px-4 py-3 rounded-2xl border border-border bg-bg-card text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 appearance-none cursor-pointer min-w-[130px]"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowFilters(!showFilters)}
          className={`relative flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl border text-sm font-medium transition-all shrink-0 ${
            showFilters || activeFilters > 0
              ? "border-accent/40 bg-accent-subtle text-accent"
              : "border-border bg-bg-card text-text-secondary hover:border-border-strong"
          }`}
        >
          <HiOutlineAdjustments className="w-4 h-4" />
          <span className="hidden sm:inline">Filtres</span>
          {activeFilters > 0 && (
            <span className="w-5 h-5 bg-accent text-white rounded-full text-[10px] font-bold flex items-center justify-center">
              {activeFilters}
            </span>
          )}
        </motion.button>
      </motion.div>

      {/* Filter panel */}
      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowFilters(false)} className="fixed inset-0 bg-black/25 backdrop-blur-sm z-40 sm:hidden" />
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.25 }} className="fixed bottom-0 left-0 right-0 z-50 sm:relative sm:z-auto sm:mb-6">
              <div className="bg-bg-card border border-border rounded-t-3xl sm:rounded-2xl p-5 sm:p-6 shadow-2xl sm:shadow-none max-h-[70vh] sm:max-h-none overflow-y-auto">
                <div className="sm:hidden flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-base">Filtres</h3>
                  <button onClick={() => setShowFilters(false)} className="p-1.5 rounded-lg hover:bg-bg-elevated"><HiOutlineX className="w-5 h-5" /></button>
                </div>
                <div className="grid sm:grid-cols-3 gap-6">
                  <div>
                    <label className="text-sm font-semibold mb-3 block">
                      Prix max : <span className="text-accent">{formatPrice(maxPrice)}</span>
                    </label>
                    <input type="range" min={50} max={500} step={10} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full" />
                    <div className="flex justify-between text-[11px] text-text-muted mt-1.5"><span>50 €</span><span>500 €</span></div>
                  </div>
                  <div className="sm:hidden">
                    <label className="text-sm font-semibold mb-3 block">Trier par</label>
                    <div className="flex flex-wrap gap-2">
                      {sortOptions.map((opt) => (
                        <button key={opt.value} onClick={() => setSort(opt.value)} className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all ${sort === opt.value ? "border-accent bg-accent-subtle text-accent" : "border-border text-text-muted"}`}>{opt.label}</button>
                      ))}
                    </div>
                  </div>
                  <div className="hidden sm:block">
                    <label className="text-sm font-semibold mb-3 block">Tri rapide</label>
                    <div className="flex flex-wrap gap-2">
                      {sortOptions.map((opt) => (
                        <button key={opt.value} onClick={() => setSort(opt.value)} className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all ${sort === opt.value ? "border-accent bg-accent-subtle text-accent" : "border-border text-text-muted"}`}>{opt.label}</button>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-end">
                    <button onClick={() => { setCategory("all"); setMaxPrice(500); setSort("newest"); setSearch(""); }} className="text-xs font-medium text-text-muted hover:text-danger transition-colors">
                      Réinitialiser
                    </button>
                  </div>
                </div>
                <div className="sm:hidden mt-5 pt-4 border-t border-border">
                  <button onClick={() => setShowFilters(false)} className="w-full bg-accent text-white py-3 rounded-xl font-semibold text-sm active:scale-[0.98] transition-transform">
                    Appliquer
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Category pills */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="flex gap-2 mb-6 sm:mb-10 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
        {categories.map((cat, i) => (
          <motion.button
            key={cat.value}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.03 * i }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCategory(cat.value)}
            className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all shrink-0 ${
              category === cat.value
                ? "bg-text-primary text-text-inverse shadow-lg"
                : "bg-bg-card text-text-secondary border border-border hover:border-border-strong hover:bg-bg-elevated"
            }`}
          >
            <cat.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            {cat.label}
          </motion.button>
        ))}
      </motion.div>

      {/* Results info */}
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <p className="text-xs sm:text-sm text-text-muted">
          {loading
            ? "Chargement..."
            : pagination
              ? `Page ${pagination.page} sur ${pagination.totalPages} — ${pagination.total} produit${pagination.total !== 1 ? "s" : ""}`
              : ""
          }
        </p>
      </div>

      {/* Product grid */}
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div key="skeleton" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <ProductGridSkeleton count={12} />
          </motion.div>
        ) : products.length === 0 ? (
          <motion.div key="empty" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-center py-16 sm:py-24">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-bg-elevated flex items-center justify-center mx-auto mb-4">
              <HiOutlineSearch className="w-7 h-7 sm:w-8 sm:h-8 text-text-muted" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2">Aucun produit trouvé</h3>
            <p className="text-text-muted text-sm">Essayez de modifier vos filtres</p>
          </motion.div>
        ) : (
          <motion.div key={`products-${page}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-7">
            {products.map((product, i) => (
              <ProductCard key={product.id} {...product} index={i} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Pagination ── */}
      {pagination && pagination.totalPages > 1 && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-1.5 sm:gap-2 mt-12 sm:mt-16"
        >
          {/* Previous */}
          <button
            onClick={() => goToPage(page - 1)}
            disabled={page <= 1}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl border border-border bg-bg-card flex items-center justify-center text-text-secondary hover:bg-bg-elevated hover:border-border-strong disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95"
          >
            <HiChevronLeft className="w-4 h-4" />
          </button>

          {/* Page numbers */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            {getPageNumbers().map((p, i) =>
              p === "..." ? (
                <span key={`dots-${i}`} className="w-8 sm:w-10 h-10 sm:h-11 flex items-center justify-center text-text-muted text-sm">
                  …
                </span>
              ) : (
                <button
                  key={p}
                  onClick={() => goToPage(p)}
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl text-sm font-semibold transition-all active:scale-95 ${
                    page === p
                      ? "bg-accent text-white shadow-md shadow-accent/25"
                      : "border border-border bg-bg-card text-text-secondary hover:bg-bg-elevated hover:border-border-strong"
                  }`}
                >
                  {p}
                </button>
              )
            )}
          </div>

          {/* Next */}
          <button
            onClick={() => goToPage(page + 1)}
            disabled={page >= totalPages}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl border border-border bg-bg-card flex items-center justify-center text-text-secondary hover:bg-bg-elevated hover:border-border-strong disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95"
          >
            <HiChevronRight className="w-4 h-4" />
          </button>
        </motion.div>
      )}

      {/* Page info below pagination */}
      {pagination && pagination.totalPages > 1 && !loading && (
        <p className="text-center text-xs text-text-muted mt-4">
          Affichage {(page - 1) * ITEMS_PER_PAGE + 1}–{Math.min(page * ITEMS_PER_PAGE, pagination.total)} sur {pagination.total}
        </p>
      )}
    </div>
  );
}
