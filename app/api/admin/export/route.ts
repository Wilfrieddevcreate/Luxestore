import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    await requireAdmin();
  } catch {
    return Response.json({ error: "Non autorisé" }, { status: 403 });
  }

  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { name: true, email: true } },
      items: { include: { product: { select: { name: true } } } },
    },
  });

  // Build CSV
  const headers = ["ID", "Date", "Client", "Email", "Adresse", "Ville", "Code postal", "Produits", "Total", "Statut", "Code promo", "Remise"];
  const rows = orders.map((o) => [
    o.id,
    new Date(o.createdAt).toLocaleDateString("fr-FR"),
    o.user.name,
    o.user.email,
    o.address,
    o.city,
    o.zip,
    o.items.map((i) => `${i.quantity}x ${i.product.name}`).join(" + "),
    o.total.toFixed(2),
    o.status,
    o.promoCode || "",
    o.discount ? `${o.discount}%` : "",
  ]);

  const csv = [
    headers.join(";"),
    ...rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(";")),
  ].join("\n");

  return new Response("\uFEFF" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="commandes-luxestore-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
