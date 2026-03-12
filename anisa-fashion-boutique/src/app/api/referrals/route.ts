import { NextRequest, NextResponse } from "next/server";
import { getCurrentUserFromRequest } from "@/lib/auth";
import { serverError } from "@/lib/api";

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUserFromRequest(req);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
    const code = user.id.slice(-8).toUpperCase();
    return NextResponse.json({
      code,
      url: `${base}/shop?ref=${code}`,
      reward: "Give 10%, Get 10%",
    });
  } catch (error) {
    return serverError(error);
  }
}
