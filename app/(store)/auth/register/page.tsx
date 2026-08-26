"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineUser } from "react-icons/hi";
import { showToast } from "@/components/ToastContainer";
import Logo from "@/components/Logo";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      showToast(data.error || "Erreur", "error");
      return;
    }
    showToast("Compte créé avec succès !");
    router.push("/");
  }

  const inputClass = "w-full pl-11 pr-4 py-3.5 rounded-2xl border border-border bg-bg text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all placeholder:text-text-muted";

  return (
    <div className="min-h-[calc(100vh-72px)] flex">
      {/* Left — decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-bg-deep items-center justify-center">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-rose/20 rounded-full blur-[100px] animate-pulse-glow" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-accent/20 rounded-full blur-[80px] animate-float" />
        <div className="absolute bottom-1/3 right-1/3 w-60 h-60 bg-rose/10 rounded-full blur-[60px] animate-float-slow" />

        <div className="relative z-10 p-16 max-w-md">
          <div className="flex items-center gap-2.5 mb-8">
            <Logo size={40} />
            <span className="text-xl font-bold">LuxeStore</span>
          </div>
          <h2 className="text-3xl font-bold mb-4 leading-tight">
            Rejoignez l'élite du <span className="text-accent">premium</span>
          </h2>
          <p className="text-text-secondary leading-relaxed">
            Créez votre compte et accédez à des offres exclusives, un suivi personnalisé et bien plus encore.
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
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <Logo size={36} />
            <span className="text-lg font-bold">LuxeStore</span>
          </div>

          <h1 className="text-2xl font-bold mb-1">Créer un compte</h1>
          <p className="text-text-secondary text-sm mb-8">
            Inscrivez-vous en quelques secondes
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium mb-2 text-text-secondary">Nom complet</label>
              <div className="relative">
                <HiOutlineUser className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} placeholder="Jean Dupont" required />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-2 text-text-secondary">Email</label>
              <div className="relative">
                <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} placeholder="jean@email.com" required />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-2 text-text-secondary">Mot de passe</label>
              <div className="relative">
                <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} placeholder="Minimum 6 caractères" minLength={6} required />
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
                <span className="relative z-10">Créer mon compte</span>
              )}
            </motion.button>
          </form>

          <p className="text-center text-sm text-text-secondary mt-6">
            Déjà un compte ?{" "}
            <Link href="/auth/login" className="text-accent hover:text-accent-hover font-semibold">
              Se connecter
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
