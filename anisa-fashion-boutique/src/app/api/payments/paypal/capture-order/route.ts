import { NextRequest, NextResponse } from "next/server";
import { capturePayPalOrder } from "@/lib/payments/paypal";
import { serverError } from "@/lib/api";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { orderId: string };
    if (!body.orderId) {
      return NextResponse.json({ error: "Missing orderId." }, { status: 400 });
    }

    const capture = await capturePayPalOrder(body.orderId);
    return NextResponse.json(capture);
  } catch (error) {
    return serverError(error);
  }
}
