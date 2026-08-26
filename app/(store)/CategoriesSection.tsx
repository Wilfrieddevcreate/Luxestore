"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { HiOutlineMusicNote, HiOutlineDesktopComputer, HiOutlineHome, HiOutlineHeart, HiOutlineClock } from "react-icons/hi";

const categoryMeta: Record<string, {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  gradient: string;
  iconBg: string;
}> = {
  Audio: { icon: HiOutlineMusicNote, label: "Audio", gradient: "from-violet-500 to-purple-600", iconBg: "bg-violet-500/10 dark:bg-violet-400/10 text-violet-600 dark:text-violet-400" },
  Accessories: { icon: HiOutlineDesktopComputer, label: "Accessoires", gradient: "from-blue-500 to-cyan-500", iconBg: "bg-blue-500/10 dark:bg-blue-400/10 text-blue-600 dark:text-blue-400" },
  Home: { icon: HiOutlineHome, label: "Maison", gradient: "from-amber-500 to-orange-500", iconBg: "bg-amber-500/10 dark:bg-amber-400/10 text-amber-600 dark:text-amber-400" },
  Lifestyle: { icon: HiOutlineHeart, label: "Lifestyle", gradient: "from-rose-500 to-pink-500", iconBg: "bg-rose-500/10 dark:bg-rose-400/10 text-rose-600 dark:text-rose-400" },
  Wearables: { icon: HiOutlineClock, label: "Montres", gradient: "from-emerald-500 to-teal-500", iconBg: "bg-emerald-500/10 dark:bg-emerald-400/10 text-emerald-600 dark:text-emerald-400" },
};

interface CategoryProps {
  categories: Array<{ name: string; count: number }>;
}

export default function CategoriesSection({ categories }: CategoryProps) {
  return (
    <AnimatedSection className="relative py-16 sm:py-24 overflow-hidden">
      {/* Background — proper dark/light */}
      <div className="absolute inset-0 bg-bg-deep" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[11px] sm:text-xs font-semibold tracking-widest text-accent uppercase mb-2 sm:mb-3 block"
          >
            Trouvez votre style
          </motion.span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
            Chaque univers a ses pépites
          </h2>
        </div>

        {/* Horizontal scroll on mobile, grid on larger */}
        <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:overflow-visible scrollbar-none">
          {categories.map((cat, i) => {
            const meta = categoryMeta[cat.name] || { icon: HiOutlineDesktopComputer, label: cat.name, gradient: "from-gray-500 to-gray-600", iconBg: "bg-gray-500/10 dark:bg-gray-400/10 text-gray-600 dark:text-gray-400" };
            const Icon = meta.icon;
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="shrink-0 w-[140px] sm:w-auto"
              >
                <Link href={`/shop?category=${cat.name}`}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.97 }}
                    className="group bg-bg-card rounded-2xl p-5 sm:p-6 text-center border border-border hover:border-accent/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 h-full"
                  >
                    {/* Icon with colored background — works in both modes */}
                    <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl ${meta.iconBg} flex items-center justify-center mx-auto mb-3 sm:mb-4 transition-transform group-hover:scale-110`}>
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <h3 className="font-semibold text-xs sm:text-sm text-text-primary">{meta.label}</h3>
                    <p className="text-[10px] sm:text-xs text-text-muted mt-1">{cat.count} produit{cat.count > 1 ? "s" : ""}</p>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
