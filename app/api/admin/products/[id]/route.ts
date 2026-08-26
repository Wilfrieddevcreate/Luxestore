import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
  } catch {
    return Response.json({ error: "Non autorisé" }, { status: 403 });
  }

  const { id } = await params;
  const data = await request.json();
  const { name, description, price, image, category, featured } = data;

  const product = await prisma.product.update({
    where: { id },
    data: {
      ...(name && { name }),
      ...(description && { description }),
      ...(price !== undefined && { price: Number(price) }),
      ...(image && { image }),
      ...(category && { category }),
      ...(featured !== undefined && { featured: Boolean(featured) }),
    },
  });

  return Response.json(product);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
  } catch {
    return Response.json({ error: "Non autorisé" }, { status: 403 });
  }

  const { id } = await params;

  await prisma.orderItem.deleteMany({ where: { productId: id } });
  await prisma.product.delete({ where: { id } });

  return Response.json({ success: true });
}
