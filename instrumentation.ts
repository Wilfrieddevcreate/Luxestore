// Exécuté une seule fois au démarrage du serveur Next.js, avant la première requête.
// Sur Render (plan Free), le système de fichiers est éphémère : la base SQLite est
// recréée à chaque redémarrage. Ce hook la repeuple automatiquement, ce qui évite
// d'avoir besoin d'un accès Shell (réservé aux plans payants).
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  const { prisma } = await import("@/lib/db");
  const { seedIfEmpty } = await import("@/lib/seed");

  try {
    const { seeded, products } = await seedIfEmpty(prisma);
    console.log(
      seeded
        ? `[seed] Base vide détectée — ${products} produits insérés.`
        : `[seed] Base déjà peuplée (${products} produits), rien à faire.`
    );
  } catch (error) {
    // Ne jamais empêcher le serveur de démarrer à cause du seed.
    console.error("[seed] Échec du seed automatique :", error);
  }
}
