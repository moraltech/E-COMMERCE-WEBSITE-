import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { serverError } from "@/lib/api";

type Props = {
  params: Promise<{ id: string }>;
};

export async function GET(_: NextRequest, { params }: Props) {
  try {
    const { id } = await params;
    const item = await prisma.product.findUnique({
      where: { id },
      include: { images: true, variants: true, reviews: true, category: true },
    });
    if (!item) return NextResponse.json({ error: "Product not found" }, { status: 404 });
    return NextResponse.json(item);
  } catch (error) {
    return serverError(error);
  }
}
