"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { HiOutlineMail, HiOutlineLockClosed } from "react-icons/hi";
import { showToast } from "@/components/ToastContainer";
import Logo from "@/components/Logo";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      showToast(data.error || "Erreur de connexion", "error");
      return;
    }
    showToast(`Bienvenue, ${data.user.name} !`);
    router.push(data.user.role === "admin" ? "/admin" : "/");
  }

  const inputClass = "w-full pl-11 pr-4 py-3.5 rounded-2xl border border-border bg-bg text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all placeholder:text-text-muted";

  return (
    <div className="min-h-[calc(100vh-72px)] flex">
      {/* Left — decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-bg-deep items-center justify-center">
        {/* Gradient orbs */}
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-accent/20 rounded-full blur-[100px] animate-pulse-glow" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-rose/20 rounded-full blur-[80px] animate-float" />
        <div className="absolute top-1/3 right-1/4 w-60 h-60 bg-accent/10 rounded-full blur-[60px] animate-float-slow" />

        {/* Content */}
        <div className="relative z-10 p-16 max-w-md">
          <div className="flex items-center gap-2.5 mb-8">
            <Logo size={40} />
            <span className="text-xl font-bold">LuxeStore</span>
          </div>
          <h2 className="text-3xl font-bold mb-4 leading-tight">
            Bienvenue dans votre espace <span className="text-accent">premium</span>
          </h2>
          <p className="text-text-secondary leading-relaxed">
            Accédez à votre compte pour gérer vos commandes, suivre vos livraisons et profiter d'offres exclusives.
          </p>
        </div>
      </div>

      {/* Right — form */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <Logo size={36} />
            <span className="text-lg font-bold">LuxeStore</span>
          </div>

          <h1 className="text-2xl font-bold mb-1">Connexion</h1>
          <p className="text-text-secondary text-sm mb-8">
            Entrez vos identifiants pour continuer
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium mb-2 text-text-secondary">Email</label>
              <div className="relative">
                <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} placeholder="demo@luxestore.com" required />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-2 text-text-secondary">Mot de passe</label>
              <div className="relative">
                <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} placeholder="password123" required />
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={loading}
              className="w-full bg-text-primary text-text-inverse py-3.5 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 relative overflow-hidden group mt-6"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-text-inverse/30 border-t-text-inverse rounded-full animate-spin" />
              ) : (
                <span className="relative z-10">Se connecter</span>
              )}
            </motion.button>
          </form>

          <p className="text-center text-sm text-text-secondary mt-6">
            Pas de compte ?{" "}
            <Link href="/auth/register" className="text-accent hover:text-accent-hover font-semibold">
              S'inscrire
            </Link>
          </p>

          <div className="mt-8 p-4 bg-bg-deep rounded-xl space-y-2 text-center">
            <p className="text-[11px] text-text-muted">
              Compte démo : <span className="font-mono text-text-secondary">demo@luxestore.com</span> / <span className="font-mono text-text-secondary">password123</span>
            </p>
            <p className="text-[11px] text-text-muted">
              Compte admin : <span className="font-mono text-text-secondary">admin@luxestore.com</span> / <span className="font-mono text-text-secondary">password123</span>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
