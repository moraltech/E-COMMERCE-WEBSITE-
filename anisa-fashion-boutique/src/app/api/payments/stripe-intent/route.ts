import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/payments/stripe";
import { serverError } from "@/lib/api";

export async function POST(req: NextRequest) {
  try {
    if (!stripe) {
      return NextResponse.json({ error: "Stripe is not configured." }, { status: 400 });
    }

    const body = (await req.json()) as { amount: number; currency?: string; metadata?: Record<string, string> };
    if (!body.amount || body.amount <= 0) {
      return NextResponse.json({ error: "Amount must be greater than zero." }, { status: 400 });
    }

    const intent = await stripe.paymentIntents.create({
      amount: Math.round(body.amount * 100),
      currency: body.currency ?? "usd",
      payment_method_types: ["card"],
      automatic_payment_methods: { enabled: true },
      metadata: body.metadata ?? {},
    });

    return NextResponse.json({
      clientSecret: intent.client_secret,
      paymentIntentId: intent.id,
    });
  } catch (error) {
    return serverError(error);
  }
}
