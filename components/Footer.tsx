"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineMail } from "react-icons/hi";
import { showToast } from "@/components/ToastContainer";
import Logo from "@/components/Logo";

const footerLinks = [
  {
    title: "Boutique",
    links: [
      { href: "/shop?category=Audio", label: "Audio" },
      { href: "/shop?category=Accessories", label: "Accessoires" },
      { href: "/shop?category=Wearables", label: "Montres" },
      { href: "/shop?category=Lifestyle", label: "Lifestyle" },
    ],
  },
  {
    title: "Infos",
    links: [
      { href: "/about", label: "À propos" },
      { href: "/contact", label: "Contact" },
      { href: "/account", label: "Mon compte" },
      { href: "/cart", label: "Mon panier" },
    ],
  },
];

export default function Footer() {
  const [nlEmail, setNlEmail] = useState("");
  const [nlLoading, setNlLoading] = useState(false);

  async function handleNewsletter(e: React.FormEvent) {
    e.preventDefault();
    if (!nlEmail.includes("@")) { showToast("Email invalide", "error"); return; }
    setNlLoading(true);
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: nlEmail }),
    });
    const data = await res.json();
    setNlLoading(false);
    showToast(data.message || "Inscription réussie !");
    if (res.ok) setNlEmail("");
  }

  return (
    <footer className="relative border-t border-border mt-auto">
      {/* Background — adapts to light/dark */}
      <div className="absolute inset-0 bg-bg-deep" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10 md:gap-12">
          {/* Brand — full width on mobile */}
          <div className="col-span-2 md:col-span-5">
            <Link href="/" className="flex items-center gap-2.5 mb-4 sm:mb-5">
              <Logo size={32} className="sm:w-9 sm:h-9 shrink-0" />
              <span className="text-base sm:text-lg font-bold tracking-tight">
                Luxe<span className="text-accent">Store</span>
              </span>
            </Link>
            <p className="text-text-secondary text-xs sm:text-sm leading-relaxed max-w-sm mb-4 sm:mb-6">
              Produits premium soigneusement sélectionnés pour les
              passionnés de technologie et de design.
            </p>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-text-muted">
              <HiOutlineMail className="w-4 h-4 shrink-0" />
              <span className="truncate">contact@luxestore.com</span>
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((section) => (
            <div key={section.title} className="col-span-1 md:col-span-2">
              <h3 className="font-semibold text-xs sm:text-sm mb-3 sm:mb-4 text-text-primary">{section.title}</h3>
              <ul className="space-y-2 sm:space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-xs sm:text-sm text-text-muted hover:text-accent transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter — full width on mobile */}
          <div className="col-span-2 md:col-span-3">
            <h3 className="font-semibold text-xs sm:text-sm mb-3 sm:mb-4 text-text-primary">Newsletter</h3>
            <p className="text-xs sm:text-sm text-text-muted mb-3 sm:mb-4">
              Recevez nos offres exclusives.
            </p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <input
                type="email"
                value={nlEmail}
                onChange={(e) => setNlEmail(e.target.value)}
                placeholder="votre@email.com"
                className="flex-1 min-w-0 px-3 sm:px-4 py-2.5 rounded-lg sm:rounded-xl border border-border bg-bg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                required
              />
              <motion.button
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={nlLoading}
                className="px-3 sm:px-4 py-2.5 bg-accent hover:bg-accent-hover text-white rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium transition-colors shrink-0 active:scale-95 disabled:opacity-60"
              >
                OK
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-[10px] sm:text-xs text-text-muted">
          <p>&copy; {new Date().getFullYear()} LuxeStore. Tous droits réservés.</p>
          <div className="flex gap-4 sm:gap-6">
            <Link href="/conditions-generales" className="hover:text-text-secondary transition-colors">Conditions générales</Link>
            <Link href="/politique-confidentialite" className="hover:text-text-secondary transition-colors">Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
