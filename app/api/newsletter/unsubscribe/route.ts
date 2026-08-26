import { prisma } from "@/lib/db";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const email = request.nextUrl.searchParams.get("email");

  if (!email) {
    return new Response("Email manquant", { status: 400 });
  }

  await prisma.newsletter.updateMany({
    where: { email },
    data: { active: false },
  });

  return new Response(`
    <!DOCTYPE html>
    <html><head><meta charset="utf-8"><title>Désabonnement</title></head>
    <body style="font-family:sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#f4f4f5;">
      <div style="text-align:center;padding:40px;">
        <h1 style="font-size:24px;margin-bottom:8px;">Désabonnement confirmé</h1>
        <p style="color:#71717a;">Vous ne recevrez plus nos emails.</p>
        <a href="${process.env.NEXT_PUBLIC_APP_URL || "/"}" style="display:inline-block;margin-top:20px;background:#4f46e5;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:600;">Retour au site</a>
      </div>
    </body></html>
  `, { headers: { "Content-Type": "text/html" } });
}
