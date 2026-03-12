import { NextRequest, NextResponse } from "next/server";
import { createPayPalOrder } from "@/lib/payments/paypal";
import { serverError } from "@/lib/api";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { total: number; currency?: string };
    if (!body.total || body.total <= 0) {
      return NextResponse.json({ error: "Invalid amount." }, { status: 400 });
    }

    const order = await createPayPalOrder(body.total.toFixed(2), body.currency ?? "USD");
    return NextResponse.json(order);
  } catch (error) {
    return serverError(error);
  }
}
