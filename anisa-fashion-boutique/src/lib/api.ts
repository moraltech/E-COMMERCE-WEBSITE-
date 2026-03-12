import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";

const limiter = rateLimit({ limit: 120, windowMs: 60_000 });

export function withRateLimit(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? req.headers.get("x-real-ip") ?? "anonymous";
  return limiter(ip);
}

export function tooManyRequests() {
  return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
}

export function serverError(error: unknown) {
  console.error(error);
  return NextResponse.json({ error: "Internal server error." }, { status: 500 });
}
