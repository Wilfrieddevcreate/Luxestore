import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ToastContainer from "@/components/ToastContainer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "LuxeStore — Boutique Premium Tech & Lifestyle",
    template: "%s | LuxeStore",
  },
  description: "Découvrez notre sélection de produits premium : audio haut de gamme, accessoires tech, montres connectées et lifestyle. Livraison gratuite dès 50€. Paiement sécurisé par carte et Mobile Money.",
  keywords: ["e-commerce", "boutique en ligne", "tech premium", "audio", "accessoires", "montres", "lifestyle", "Bénin", "Cotonou", "Mobile Money", "MTN MoMo"],
  authors: [{ name: "LuxeStore" }],
  creator: "LuxeStore",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "LuxeStore",
    title: "LuxeStore — Boutique Premium Tech & Lifestyle",
    description: "Produits premium sélectionnés pour les passionnés de technologie et de design.",
  },
  twitter: {
    card: "summary_large_image",
    title: "LuxeStore — Boutique Premium Tech & Lifestyle",
    description: "Produits premium sélectionnés pour les passionnés de technologie et de design.",
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} h-full`} suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches)){document.documentElement.classList.add('dark')}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased overflow-x-hidden">
        {children}
        <ToastContainer />
      </body>
    </html>
  );
}
