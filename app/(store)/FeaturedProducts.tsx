"use client";

import ProductCard from "@/components/ProductCard";
import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export default function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <AnimatedSection className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
      {/* Section header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-8 sm:mb-14">
        <div>
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xs font-semibold tracking-widest text-accent uppercase mb-3 block"
          >
            Les plus demandés
          </motion.span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Ce que nos clients adorent
          </h2>
        </div>
        <Link
          href="/shop"
          className="group hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-accent transition-colors"
        >
          Voir tout
          <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 lg:gap-8">
        {products.map((product, i) => (
          <ProductCard key={product.id} {...product} index={i} />
        ))}
      </div>

      {/* Mobile CTA */}
      <div className="sm:hidden mt-10 text-center">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-sm font-semibold text-accent"
        >
          Voir tous les produits <HiArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </AnimatedSection>
  );
}
