// Seed en ligne de commande, pour le développement local : réinitialise
// entièrement la base puis la repeuple.
//   npx tsx prisma/seed.mts
// En production, le seed est géré automatiquement par instrumentation.ts.
const { PrismaBetterSqlite3 } = await import("@prisma/adapter-better-sqlite3");
const { PrismaClient } = await import("../app/generated/prisma/client.ts");
const { seedDatabase, resetDatabase } = await import("../lib/seed.ts");

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL || "file:dev.db" });
const prisma = new PrismaClient({ adapter });

console.log("Seeding database...");
await resetDatabase(prisma);
const count = await seedDatabase(prisma);
console.log(`Seeded ${count} products, 2 users, 3 promo codes`);

await prisma.$disconnect();
