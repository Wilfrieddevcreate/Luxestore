"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import {
  HiOutlineChartBar,
  HiOutlineCube,
  HiOutlineClipboardList,
  HiOutlineUsers,
  HiOutlineArrowLeft,
  HiOutlinePlus,
  HiOutlineMenu,
  HiOutlineX,
  HiOutlineLogout,
  HiOutlineCog,
} from "react-icons/hi";
import { HiMoon, HiSun } from "react-icons/hi2";
import Logo from "@/components/Logo";

interface User { name: string; email: string; role: string; }

const nav = [
  { href: "/admin", icon: HiOutlineChartBar, label: "Dashboard", exact: true },
  { href: "/admin/products", icon: HiOutlineCube, label: "Produits" },
  { href: "/admin/orders", icon: HiOutlineClipboardList, label: "Commandes" },
  { href: "/admin/users", icon: HiOutlineUsers, label: "Utilisateurs" },
  { href: "/admin/settings", icon: HiOutlineCog, label: "Paramètres" },
];

const titles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/products": "Produits",
  "/admin/orders": "Commandes",
  "/admin/settings": "Paramètres",
  "/admin/users": "Utilisateurs",
  "/admin/products/new": "Nouveau produit",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data) => {
        if (!data.user || data.user.role !== "admin") router.push("/auth/login");
        else setUser(data.user);
        setLoading(false);
      })
      .catch(() => { router.push("/auth/login"); setLoading(false); });
  }, [router]);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  function toggleTheme() {
    const n = !dark; setDark(n);
    document.documentElement.classList.toggle("dark", n);
    localStorage.setItem("theme", n ? "dark" : "light");
  }

  function logout() {
    document.cookie = "token=; Path=/; Max-Age=0";
    router.push("/auth/login");
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-bg">
      <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
    </div>
  );
  if (!user) return null;

  const title = titles[pathname] || (pathname.includes("/edit") ? "Modifier le produit" : "Admin");

  /* ── Shared sidebar contents ── */
  function Sidebar({ onNav }: { onNav?: () => void }) {
    if (!user) return null;
    return (
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="h-16 flex items-center gap-3 px-5 border-b border-border shrink-0">
          <Logo size={32} className="shrink-0" />
          <div className="min-w-0">
            <span className="text-sm font-bold block leading-none tracking-tight">LuxeStore</span>
            <span className="text-[10px] text-text-muted">Admin</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          <p className="text-[10px] font-semibold text-text-muted uppercase tracking-widest px-3 pt-2 pb-2">Menu</p>
          {nav.map((item) => {
            const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} onClick={onNav}>
                <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
                  active
                    ? "bg-accent text-white shadow-md shadow-accent/20"
                    : "text-text-secondary hover:bg-bg-elevated hover:text-text-primary"
                }`}>
                  <item.icon className="w-[18px] h-[18px] shrink-0" />
                  {item.label}
                </div>
              </Link>
            );
          })}

          <p className="text-[10px] font-semibold text-text-muted uppercase tracking-widest px-3 pt-5 pb-2">Actions</p>
          <Link href="/admin/products/new" onClick={onNav}>
            <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium text-accent hover:bg-accent-subtle transition-all">
              <HiOutlinePlus className="w-[18px] h-[18px] shrink-0" />
              Nouveau produit
            </div>
          </Link>
          <Link href="/" onClick={onNav}>
            <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium text-text-muted hover:bg-bg-elevated hover:text-text-secondary transition-all">
              <HiOutlineArrowLeft className="w-[18px] h-[18px] shrink-0" />
              Retour au site
            </div>
          </Link>
        </nav>

        {/* User */}
        <div className="p-3 border-t border-border shrink-0">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold shrink-0">
              {user.name.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold truncate">{user.name}</p>
              <p className="text-[10px] text-text-muted truncate">{user.email}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button onClick={toggleTheme} className="flex items-center justify-center gap-1.5 px-2 py-2 rounded-lg text-[11px] text-text-muted hover:bg-bg-elevated transition-all border border-border">
              {dark ? <HiSun className="w-3.5 h-3.5 text-amber-400" /> : <HiMoon className="w-3.5 h-3.5" />}
              {dark ? "Clair" : "Sombre"}
            </button>
            <button onClick={logout} className="flex items-center justify-center gap-1.5 px-2 py-2 rounded-lg text-[11px] text-text-muted hover:bg-danger-subtle hover:text-danger transition-all border border-border">
              <HiOutlineLogout className="w-3.5 h-3.5" />
              Quitter
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg flex">
      {/* ── Desktop sidebar ── */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-60 bg-bg-card border-r border-border z-40 flex-col">
        <Sidebar />
      </aside>

      {/* ── Mobile overlay ── */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 lg:hidden" />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 260 }}
              className="fixed left-0 top-0 bottom-0 w-[270px] max-w-[80vw] bg-bg-card border-r border-border z-50 lg:hidden shadow-2xl flex flex-col"
            >
              <button onClick={() => setOpen(false)} className="absolute top-4 right-3 p-1.5 rounded-lg hover:bg-bg-elevated z-10">
                <HiOutlineX className="w-5 h-5" />
              </button>
              <Sidebar onNav={() => setOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ── Main area ── */}
      <div className="flex-1 lg:ml-60 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-30 h-14 sm:h-16 bg-bg/90 backdrop-blur-xl border-b border-border flex items-center justify-between px-4 sm:px-6 lg:px-8 shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => setOpen(true)} className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-bg-elevated transition-colors">
              <HiOutlineMenu className="w-5 h-5" />
            </button>
            <h1 className="text-sm sm:text-base font-bold">{title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/admin/products/new" className="hidden sm:block">
              <button className="flex items-center gap-1.5 bg-accent hover:bg-accent-hover text-white px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors">
                <HiOutlinePlus className="w-3.5 h-3.5" />
                Ajouter
              </button>
            </Link>
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white text-[11px] font-bold">
              {user.name.charAt(0)}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <motion.div key={pathname} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
