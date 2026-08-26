"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { HiArrowRight, HiOutlineShieldCheck, HiOutlineTruck, HiOutlineRefresh } from "react-icons/hi";
import { useRef } from "react";

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  return (
    <section ref={ref} className="relative min-h-[100svh] flex items-center overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-[280px] sm:w-[400px] lg:w-[500px] h-[280px] sm:h-[400px] lg:h-[500px] rounded-full bg-accent/20 blur-[80px] lg:blur-[100px] animate-pulse-glow" />
        <div className="absolute top-1/2 -left-20 w-[200px] sm:w-[300px] lg:w-[400px] h-[200px] sm:h-[300px] lg:h-[400px] rounded-full bg-accent/15 blur-[60px] lg:blur-[80px] animate-float-slow" />
      </div>

      <motion.div style={{ opacity, scale }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 sm:py-0">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          {/* Texte */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
              <span className="inline-flex items-center gap-2 bg-accent-subtle rounded-full px-3 sm:px-4 py-1.5 mb-6 sm:mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-wide text-accent uppercase">Nouveautés disponibles</span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-[2.25rem] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-extrabold leading-[1.1] tracking-tight mb-4 sm:mb-6"
            >
              La tech que vous
              <br />
              <span className="text-accent">méritez vraiment</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="text-text-secondary text-base sm:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8 sm:mb-10"
            >
              Des casques audio aux montres connectées, chaque produit est
              testé et approuvé par notre équipe. Zéro compromis sur
              la qualité, des prix justes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
            >
              <Link href="/shop" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative w-full sm:w-auto bg-accent hover:bg-accent-hover text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold text-sm flex items-center justify-center gap-3 shadow-lg shadow-accent/25 transition-colors"
                >
                  Voir les produits
                  <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
              <Link href="/about" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold text-sm border border-border-strong hover:border-accent hover:text-accent transition-all"
                >
                  Qui sommes-nous ?
                </motion.button>
              </Link>
            </motion.div>

            {/* Avantages — plus utile que des stats vagues */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-10 sm:mt-14 justify-center lg:justify-start"
            >
              {[
                { icon: HiOutlineTruck, text: "Livraison gratuite dès 50€" },
                { icon: HiOutlineShieldCheck, text: "Garantie 2 ans incluse" },
                { icon: HiOutlineRefresh, text: "Retour sous 30 jours" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 justify-center lg:justify-start">
                  <Icon className="w-4 h-4 text-accent shrink-0" />
                  <span className="text-xs sm:text-sm text-text-secondary">{text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Image hero */}
          <motion.div style={{ y }} className="relative order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, type: "spring" }}
              className="relative"
            >
              {/* Glow */}
              <div className="absolute inset-0 bg-accent/15 rounded-3xl blur-[40px] sm:blur-[60px] scale-90" />

              {/* Image */}
              <div className="relative aspect-[4/5] max-w-[280px] sm:max-w-sm lg:max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80"
                  alt="Casque audio premium sans fil avec réduction de bruit active"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* Fiche produit sur l'image */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  className="absolute bottom-3 sm:bottom-6 left-3 sm:left-6 right-3 sm:right-6"
                >
                  <div className="bg-black/70 backdrop-blur-xl rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/10">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white text-xs sm:text-sm font-semibold">Midnight Noir</p>
                        <p className="text-white/60 text-[10px] sm:text-xs">Casque sans fil · ANC</p>
                      </div>
                      <div className="text-white font-bold text-sm sm:text-lg">349 €</div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Badge avis — desktop uniquement */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4, type: "spring" }}
                className="absolute -left-4 top-1/4 hidden xl:block"
              >
                <div className="glass-strong bg-bg-glass-strong rounded-2xl p-3.5 shadow-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="flex -space-x-1.5">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="w-5 h-5 rounded-full bg-accent border-2 border-bg" />
                      ))}
                    </div>
                    <span className="text-xs font-semibold">+2 400</span>
                  </div>
                  <p className="text-[10px] text-text-muted">clients nous font confiance</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Indicateur de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-8 rounded-full border-2 border-text-muted/30 flex justify-center pt-1.5"
        >
          <div className="w-1 h-1 rounded-full bg-text-muted/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
