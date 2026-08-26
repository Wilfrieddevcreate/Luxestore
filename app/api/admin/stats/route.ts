import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    await requireAdmin();
  } catch {
    return Response.json({ error: "Non autorisé" }, { status: 403 });
  }

  const [productCount, userCount, orderCount, orders] = await Promise.all([
    prisma.product.count(),
    prisma.user.count(),
    prisma.order.count(),
    prisma.order.findMany({ select: { total: true } }),
  ]);

  const revenue = orders.reduce((sum, o) => sum + o.total, 0);

  return Response.json({ productCount, userCount, orderCount, revenue });
}
