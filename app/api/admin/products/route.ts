import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { sendNewProductNotification } from "@/lib/email";

export async function GET() {
  try {
    await requireAdmin();
  } catch {
    return Response.json({ error: "Non autorisé" }, { status: 403 });
  }

  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { orderItems: true } } },
  });

  return Response.json(products);
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
  } catch {
    return Response.json({ error: "Non autorisé" }, { status: 403 });
  }

  const data = await request.json();
  const { name, description, price, image, category, featured } = data;

  if (!name || !description || !price || !image || !category) {
    return Response.json({ error: "Champs requis manquants" }, { status: 400 });
  }

  const product = await prisma.product.create({
    data: { name, description, price: Number(price), image, category, featured: Boolean(featured) },
  });

  // Notify newsletter subscribers (non-blocking)
  prisma.newsletter.findMany({ where: { active: true }, select: { email: true } })
    .then((subs) => {
      if (subs.length > 0) {
        sendNewProductNotification(
          subs.map((s) => s.email),
          { name: product.name, price: product.price, image: product.image, id: product.id }
        ).catch((err) => console.error("Newsletter notification error:", err));
      }
    });

  return Response.json(product, { status: 201 });
}
