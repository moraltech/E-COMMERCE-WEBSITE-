import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = (await req.json()) as { subtotal: number; country?: string };
  const subtotal = Number(body.subtotal || 0);
  const shipping = subtotal >= 99 ? 0 : 8;
  const methods = [
    { label: "Standard (3-5 days)", cost: shipping },
    { label: "Express (1-2 days)", cost: shipping + 12 },
  ];
  return NextResponse.json({
    country: body.country ?? "US",
    methods,
  });
}
