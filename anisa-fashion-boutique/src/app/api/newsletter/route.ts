import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { newsletterSchema } from "@/lib/validations";
import { sendEmail } from "@/lib/email";
import { serverError, tooManyRequests, withRateLimit } from "@/lib/api";

export async function POST(req: NextRequest) {
  try {
    const rate = withRateLimit(req);
    if (!rate.success) return tooManyRequests();

    const parsed = newsletterSchema.safeParse(await req.json());
    if (!parsed.success) return NextResponse.json({ error: "Invalid email." }, { status: 400 });

    await prisma.newsletterSubscription.upsert({
      where: { email: parsed.data.email },
      update: {},
      create: { email: parsed.data.email },
    });

    await sendEmail({
      to: parsed.data.email,
      subject: "Welcome to ANISA newsletter",
      html: "<h2>Welcome to ANISA Fashion Boutique</h2><p>You are now subscribed to weekly drops and exclusive deals.</p>",
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return serverError(error);
  }
}
