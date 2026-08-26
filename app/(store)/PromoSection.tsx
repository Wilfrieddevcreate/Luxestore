"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
import AnimatedSection from "@/components/AnimatedSection";
import { useRef } from "react";

export default function PromoSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
      <motion.div ref={ref} className="relative overflow-hidden rounded-2xl sm:rounded-[2rem] min-h-[300px] sm:min-h-[400px] flex items-center">
        {/* Parallax background image */}
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-[-20%] bg-cover bg-center"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
          <img
            src="https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=1400&q=80"
            alt="Promo"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-accent/40 mix-blend-multiply" />
        </motion.div>

        {/* Content */}
        <div className="relative z-10 p-5 sm:p-8 md:p-12 lg:p-16 max-w-xl">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Offre limitée
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-3 sm:mb-4"
          >
            Votre première commande à -20%
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-base sm:text-lg mb-8 leading-relaxed"
          >
            Utilisez le code{" "}
            <span className="font-mono font-bold bg-white/15 backdrop-blur-sm px-3 py-1 rounded-lg text-white">
              LUXE20
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Link href="/shop">
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group bg-white text-black font-semibold px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm flex items-center gap-3 shadow-2xl hover:shadow-white/20 transition-shadow w-full sm:w-auto justify-center active:scale-[0.97]"
              >
                J'en profite
                <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-10 right-10 w-32 h-32 border border-white/10 rounded-full hidden sm:block" />
        <div className="absolute bottom-10 right-20 w-20 h-20 border border-white/5 rounded-full hidden sm:block" />
      </motion.div>
    </AnimatedSection>
  );
}
