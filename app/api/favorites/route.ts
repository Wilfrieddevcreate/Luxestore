import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return Response.json({ favorites: [], ids: [] });
  }

  const favorites = await prisma.favorite.findMany({
    where: { userId: session.userId },
    include: { product: true },
    orderBy: { createdAt: "desc" },
  });

  return Response.json({
    favorites,
    ids: favorites.map((f) => f.productId),
  });
}
