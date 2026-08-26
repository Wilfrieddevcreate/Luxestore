import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos — Notre histoire et nos valeurs",
  description: "Découvrez LuxeStore, notre mission et nos engagements : qualité premium, livraison express et satisfaction garantie.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
