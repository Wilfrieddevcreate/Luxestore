import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Nous contacter",
  description: "Contactez l'équipe LuxeStore par email ou téléphone. Nous sommes disponibles pour répondre à toutes vos questions.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
