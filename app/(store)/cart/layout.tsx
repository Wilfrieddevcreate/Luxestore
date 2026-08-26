import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panier — Vos articles sélectionnés",
  description: "Consultez votre panier LuxeStore et finalisez votre commande. Livraison gratuite dès 50€.",
  robots: { index: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
