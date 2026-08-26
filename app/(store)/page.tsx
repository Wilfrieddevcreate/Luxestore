import { prisma } from "@/lib/db";
import HeroSection from "./HeroSection";
import FeaturedProducts from "./FeaturedProducts";
import CategoriesSection from "./CategoriesSection";
import PromoSection from "./PromoSection";

export const dynamic = "force-dynamic";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "LuxeStore",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://luxestore.com",
  description: "Boutique en ligne premium — tech, audio, accessoires et lifestyle.",
  potentialAction: {
    "@type": "SearchAction",
    target: `${process.env.NEXT_PUBLIC_APP_URL || "https://luxestore.com"}/shop?search={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default async function Home() {
  const [featuredProducts, categories] = await Promise.all([
    prisma.product.findMany({ where: { featured: true }, take: 6 }),
    prisma.product.groupBy({ by: ["category"], _count: true }),
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroSection />
      <FeaturedProducts products={featuredProducts} />
      <CategoriesSection categories={categories.map((c) => ({ name: c.category, count: c._count }))} />
      <PromoSection />
    </>
  );
}
