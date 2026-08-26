import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ productId: string }> }
) {
  const { productId } = await params;

  const reviews = await prisma.review.findMany({
    where: { productId },
    include: { user: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });

  const count = reviews.length;
  const average = count > 0
    ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / count) * 10) / 10
    : 0;

  return Response.json({ reviews, average, count });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ productId: string }> }
) {
  const session = await getSession();
  if (!session) {
    return Response.json({ error: "Connectez-vous pour laisser un avis" }, { status: 401 });
  }

  const { productId } = await params;
  const { rating, comment } = await request.json();

  if (!rating || rating < 1 || rating > 5) {
    return Response.json({ error: "Note entre 1 et 5 requise" }, { status: 400 });
  }
  if (!comment || comment.trim().length < 3) {
    return Response.json({ error: "Commentaire trop court (min 3 caractères)" }, { status: 400 });
  }

  // Check if user already reviewed this product
  const existing = await prisma.review.findUnique({
    where: { userId_productId: { userId: session.userId, productId } },
  });

  if (existing) {
    // Update existing review
    const updated = await prisma.review.update({
      where: { id: existing.id },
      data: { rating, comment: comment.trim() },
      include: { user: { select: { name: true } } },
    });
    return Response.json({ review: updated, updated: true });
  }

  const review = await prisma.review.create({
    data: {
      rating,
      comment: comment.trim(),
      userId: session.userId,
      productId,
    },
    include: { user: { select: { name: true } } },
  });

  return Response.json({ review, updated: false }, { status: 201 });
}
