import { prisma } from "@/lib/db";
import { requireAdmin, getSession } from "@/lib/auth";

export async function GET() {
  const settings = await prisma.siteSettings.findUnique({ where: { id: "main" } });
  return Response.json(settings || { maintenanceMode: false, maintenanceMessage: "" });
}

export async function PUT(request: Request) {
  try {
    await requireAdmin();
  } catch {
    return Response.json({ error: "Non autorisé" }, { status: 403 });
  }

  const { maintenanceMode, maintenanceMessage } = await request.json();

  const settings = await prisma.siteSettings.upsert({
    where: { id: "main" },
    update: {
      ...(maintenanceMode !== undefined && { maintenanceMode }),
      ...(maintenanceMessage !== undefined && { maintenanceMessage }),
    },
    create: { id: "main", maintenanceMode: maintenanceMode || false, maintenanceMessage: maintenanceMessage || "" },
  });

  return Response.json(settings);
}
