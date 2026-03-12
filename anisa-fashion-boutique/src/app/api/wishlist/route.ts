import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUserFromRequest } from "@/lib/auth";
import { serverError } from "@/lib/api";

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUserFromRequest(req);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const items = await prisma.wishlistItem.findMany({
      where: { userId: user.id },
      include: { product: { include: { images: true } } },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ items });
  } catch (error) {
    return serverError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUserFromRequest(req);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const body = (await req.json()) as { productId: string };
    if (!body.productId) return NextResponse.json({ error: "productId is required." }, { status: 400 });

    const item = await prisma.wishlistItem.upsert({
      where: {
        userId_productId: { userId: user.id, productId: body.productId },
      },
      update: {},
      create: { userId: user.id, productId: body.productId },
    });
    return NextResponse.json(item);
  } catch (error) {
    return serverError(error);
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const user = await getCurrentUserFromRequest(req);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const productId = req.nextUrl.searchParams.get("productId");
    if (!productId) return NextResponse.json({ error: "productId is required." }, { status: 400 });

    await prisma.wishlistItem.delete({
      where: {
        userId_productId: { userId: user.id, productId },
      },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return serverError(error);
  }
}
