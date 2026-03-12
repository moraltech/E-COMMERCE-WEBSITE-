import { NextRequest, NextResponse } from "next/server";
import { getCurrentUserFromRequest } from "@/lib/auth";

export async function requireAuth(req: NextRequest) {
  const user = await getCurrentUserFromRequest(req);
  if (!user) {
    return {
      user: null,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  return { user, response: null };
}

export async function requireAdmin(req: NextRequest) {
  const auth = await requireAuth(req);
  if (auth.response) return auth;

  if (auth.user?.role !== "ADMIN") {
    return {
      user: null,
      response: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }

  return auth;
}
