import { hash } from "bcryptjs";
import type { PrismaClient } from "@/app/generated/prisma/client";

// Données et logique de seed partagées entre :
//  - prisma/seed.mts        (CLI, en local)
//  - instrumentation.ts     (démarrage du serveur, en production)
// Le client Prisma est passé en paramètre pour que le script CLI puisse
// fournir le sien sans dépendre de l'alias "@/" ni du runtime Next.

const images: Record<string, string[]> = {
  Audio: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80",
    "https://images.unsplash.com/photo-1599669454699-248893623440?w=800&q=80",
    "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&q=80",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80",
  ],
  Accessories: [
    "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&q=80",
    "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80",
    "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=800&q=80",
    "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=800&q=80",
    "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80",
  ],
  Wearables: [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
    "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80",
    "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80",
    "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800&q=80",
  ],
  Home: [
    "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=800&q=80",
    "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=80",
    "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
    "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?w=800&q=80",
  ],
  Lifestyle: [
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80",
    "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=800&q=80",
    "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800&q=80",
  ],
};

const productNames: Record<string, string[]> = {
  Audio: [
    "Midnight Noir Headphones", "Aura Portable Speaker", "Vertex Gaming Headset",
    "Echo Studio Monitor", "Bass Titan Earbuds", "SoundWave Mini", "Clarity Pro DAC",
    "Rhythm Bone Conduction", "AmpX Turntable", "VoiceMax Conference Mic",
    "HarmonyQ ANC Buds", "PulseDriver Sub", "TrueSound Open-ear",
  ],
  Accessories: [
    "Zenith Mechanical Keyboard", "Orbit Wireless Mouse", "Nebula USB-C Hub",
    "Prism 4K Webcam", "Cascade Power Bank", "FlexMount Monitor Arm",
    "NanoCharge Pad", "DataVault SSD 2TB", "ClearView Screen Protector",
    "SwiftDock Thunderbolt", "ErgoRest Wrist Pad", "LightStrip RGB Pro",
    "CableOrg Magnetic Set",
  ],
  Wearables: [
    "Eclipse Smart Watch", "Titan Fitness Band", "Pulse Health Ring",
    "AeroLite GPS Watch", "VitaSense Tracker", "ChronoX Dive Watch",
    "StepMaster Pro", "ZenBand Meditation", "NightOwl Sleep Monitor",
    "TrailRunner Ultra",
  ],
  Home: [
    "Lumina Desk Lamp", "BreezePure Air Purifier", "AromaMist Diffuser",
    "SmartPlug WiFi 4-Pack", "ThermoSense Climate", "NightLight Sensor",
    "SoundSleep White Noise", "CleanBot Mini Vacuum", "HydroGrow Smart Pot",
    "LuxFrame Digital Canvas",
  ],
  Lifestyle: [
    "Terra Backpack", "Solstice Sunglasses", "UrbanCarry Sling",
    "HydroFlask Titanium", "GripCase Carbon", "DailyPlanner Notebook",
    "TravelCube Organizer", "PhotoPrint Instant Cam", "FitMeal Prep Set",
    "ZenMat Yoga Premium",
  ],
};

const descriptions = [
  "Engineered for perfection with premium materials and cutting-edge technology. Designed to elevate your everyday experience.",
  "Crafted with meticulous attention to detail using aerospace-grade components. Uncompromising quality meets elegant design.",
  "Next-generation innovation packed in a sleek, minimal form factor. Built for those who demand excellence.",
  "Professional-grade performance in a beautifully designed package. Seamlessly integrates into your premium lifestyle.",
  "Ultra-premium build quality with sustainable materials. The perfect balance of form, function, and durability.",
  "Award-winning design meets state-of-the-art engineering. Experience the future of premium tech today.",
  "Handcrafted precision with intelligent features that adapt to your needs. Redefining what premium means.",
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateProducts() {
  const allProducts: Array<{
    name: string; description: string; price: number;
    image: string; category: string; stock: number; featured: boolean;
  }> = [];

  const cats = Object.keys(productNames);
  for (const cat of cats) {
    const names = productNames[cat];
    const imgs = images[cat];
    for (let i = 0; i < names.length; i++) {
      const price = Math.round((50 + Math.random() * 400) * 100) / 100;
      const stock = Math.random() > 0.1 ? Math.floor(5 + Math.random() * 100) : 0; // ~10% out of stock
      allProducts.push({
        name: names[i],
        description: pick(descriptions),
        price,
        image: imgs[i % imgs.length],
        category: cat,
        stock,
        featured: i < 2,
      });
    }
  }

  return allProducts;
}

/** Remplit la base. Ne supprime rien : à n'appeler que sur une base vide. */
export async function seedDatabase(prisma: PrismaClient) {
  const hashedPassword = await hash("password123", 12);
  await prisma.user.create({
    data: { email: "demo@luxestore.com", name: "Demo User", password: hashedPassword, role: "user" },
  });
  await prisma.user.create({
    data: { email: "admin@luxestore.com", name: "Admin", password: hashedPassword, role: "admin" },
  });

  const products = generateProducts();
  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  await prisma.promoCode.create({ data: { code: "LUXE20", discount: 20 } });
  await prisma.promoCode.create({ data: { code: "WELCOME10", discount: 10 } });
  await prisma.promoCode.create({ data: { code: "VIP30", discount: 30 } });

  await prisma.siteSettings.upsert({ where: { id: "main" }, update: {}, create: { id: "main" } });

  return products.length;
}

/** Vide entièrement la base. Réservé au développement local. */
export async function resetDatabase(prisma: PrismaClient) {
  await prisma.review.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.product.deleteMany();
  await prisma.promoCode.deleteMany();
  await prisma.user.deleteMany();
}

/**
 * Seede uniquement si le catalogue est vide. Idempotent : sur une base déjà
 * peuplée, ne touche à rien (commandes et comptes clients préservés).
 */
export async function seedIfEmpty(prisma: PrismaClient) {
  const existing = await prisma.product.count();
  if (existing > 0) return { seeded: false, products: existing };

  const products = await seedDatabase(prisma);
  return { seeded: true, products };
}
