"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { HiOutlineShieldCheck, HiOutlineTruck, HiOutlineHeart } from "react-icons/hi";

const values = [
  { icon: HiOutlineShieldCheck, title: "Qualité premium", desc: "Chaque produit est rigoureusement sélectionné pour sa qualité de fabrication et ses matériaux." },
  { icon: HiOutlineTruck, title: "Livraison express", desc: "Livraison gratuite en 24-48h sur toutes les commandes de plus de 50€." },
  { icon: HiOutlineHeart, title: "Satisfaction garantie", desc: "30 jours pour changer d'avis. Retour gratuit et remboursement intégral." },
];

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <span className="text-xs font-semibold tracking-widest text-accent uppercase mb-3 block">Notre histoire</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
          À propos de <span className="text-accent">LuxeStore</span>
        </h1>
        <p className="text-text-secondary text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
          LuxeStore est né de la passion pour la technologie et le design.
          Nous sélectionnons les meilleurs produits tech et lifestyle pour vous offrir
          une expérience d'achat premium, du choix à la livraison.
        </p>
        <p className="text-text-secondary leading-relaxed mb-16 max-w-2xl">
          Notre mission : rendre accessible l'excellence technologique à travers
          une curation exigeante et un service client irréprochable.
          Chaque produit dans notre catalogue a été testé et approuvé
          par notre équipe d'experts.
        </p>
      </motion.div>

      <AnimatedSection className="grid sm:grid-cols-3 gap-6">
        {values.map((v, i) => (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-bg-card border border-border rounded-2xl p-6"
          >
            <div className="w-12 h-12 rounded-xl bg-accent-subtle flex items-center justify-center mb-4">
              <v.icon className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-semibold mb-2">{v.title}</h3>
            <p className="text-sm text-text-secondary leading-relaxed">{v.desc}</p>
          </motion.div>
        ))}
      </AnimatedSection>
    </div>
  );
}
