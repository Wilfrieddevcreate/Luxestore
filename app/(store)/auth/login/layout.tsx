import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Connexion — Accéder à mon compte",
  description: "Connectez-vous à votre compte LuxeStore pour gérer vos commandes et accéder à vos favoris.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
