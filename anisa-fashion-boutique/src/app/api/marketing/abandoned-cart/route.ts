import { NextRequest, NextResponse } from "next/server";
import { sendEmail } from "@/lib/email";
import { requireAdmin } from "@/lib/guards";
import { serverError } from "@/lib/api";

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (admin.response) return admin.response;

    const body = (await req.json()) as {
      email: string;
      firstName?: string;
      checkoutUrl?: string;
    };
    if (!body.email) return NextResponse.json({ error: "email is required" }, { status: 400 });

    const checkoutUrl = body.checkoutUrl ?? `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/checkout`;
    await sendEmail({
      to: body.email,
      subject: "Your ANISA cart is waiting",
      html: `
        <h2>Hi ${body.firstName ?? "there"},</h2>
        <p>You left stylish picks in your cart. Complete your order before they sell out.</p>
        <p><a href="${checkoutUrl}">Return to checkout</a></p>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return serverError(error);
  }
}
