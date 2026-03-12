import { Prisma } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/guards";
import { serverError } from "@/lib/api";
import { slugify } from "@/lib/utils";

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (admin.response) return admin.response;

    const body = (await req.json()) as {
      name: string;
      slug?: string;
      sku: string;
      brand: string;
      description: string;
      fabricCare: string;
      style: string;
      occasion: string;
      gender: string;
      categorySlug: string;
      price: number;
      salePrice?: number | null;
      stock: number;
    };

    const category = await prisma.category.findUnique({ where: { slug: body.categorySlug } });
    if (!category) return NextResponse.json({ error: "Category not found." }, { status: 404 });

    const product = await prisma.product.create({
      data: {
        name: body.name,
        slug: body.slug || slugify(body.name),
        sku: body.sku,
        brand: body.brand,
        description: body.description,
        fabricCare: body.fabricCare,
        style: body.style,
        occasion: body.occasion,
        gender: body.gender,
        categoryId: category.id,
        price: new Prisma.Decimal(Number(body.price || 0).toFixed(2)),
        salePrice:
          body.salePrice && body.salePrice > 0
            ? new Prisma.Decimal(Number(body.salePrice).toFixed(2))
            : null,
        stock: Number(body.stock || 0),
        images: {
          create: [
            {
              url: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1200&auto=format&fit=crop",
              altText: body.name,
            },
          ],
        },
      },
    });

    return NextResponse.json(product);
  } catch (error) {
    return serverError(error);
  }
}
