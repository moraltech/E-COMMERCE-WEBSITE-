import { Prisma } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/guards";
import { serverError } from "@/lib/api";

type Props = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, { params }: Props) {
  try {
    const admin = await requireAdmin(req);
    if (admin.response) return admin.response;
    const { id } = await params;
    const body = (await req.json()) as {
      name?: string;
      description?: string;
      price?: number;
      salePrice?: number | null;
      stock?: number;
      isActive?: boolean;
    };

    const product = await prisma.product.update({
      where: { id },
      data: {
        ...(body.name ? { name: body.name } : {}),
        ...(body.description ? { description: body.description } : {}),
        ...(body.price !== undefined ? { price: new Prisma.Decimal(body.price.toFixed(2)) } : {}),
        ...(body.salePrice !== undefined
          ? {
              salePrice:
                body.salePrice === null
                  ? null
                  : new Prisma.Decimal(Number(body.salePrice).toFixed(2)),
            }
          : {}),
        ...(body.stock !== undefined ? { stock: body.stock } : {}),
        ...(body.isActive !== undefined ? { isActive: body.isActive } : {}),
      },
    });
    return NextResponse.json(product);
  } catch (error) {
    return serverError(error);
  }
}

export async function DELETE(req: NextRequest, { params }: Props) {
  try {
    const admin = await requireAdmin(req);
    if (admin.response) return admin.response;
    const { id } = await params;
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return serverError(error);
  }
}
