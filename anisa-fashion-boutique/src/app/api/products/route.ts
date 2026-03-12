import { NextRequest, NextResponse } from "next/server";
import { getProducts } from "@/lib/data";
import { prisma } from "@/lib/prisma";
import { serverError } from "@/lib/api";

export async function GET(req: NextRequest) {
  try {
    const url = req.nextUrl.searchParams;
    const result = await getProducts({
      category: url.get("category") ?? undefined,
      search: url.get("search") ?? undefined,
      size: url.get("size") ?? undefined,
      color: url.get("color") ?? undefined,
      minPrice: url.get("minPrice") ? Number(url.get("minPrice")) : undefined,
      maxPrice: url.get("maxPrice") ? Number(url.get("maxPrice")) : undefined,
      brand: url.get("brand") ?? undefined,
      occasion: url.get("occasion") ?? undefined,
      style: url.get("style") ?? undefined,
      sort: url.get("sort") ?? undefined,
      page: url.get("page") ? Number(url.get("page")) : undefined,
      pageSize: url.get("pageSize") ? Number(url.get("pageSize")) : undefined,
    });

    return NextResponse.json(result);
  } catch (error) {
    return serverError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      productIds?: string[];
      search?: string;
    };
    if (body.productIds && body.productIds.length > 0) {
      const items = await prisma.product.findMany({
        where: { id: { in: body.productIds }, isActive: true },
        include: { images: true },
      });
      return NextResponse.json({ items });
    }

    const items = await prisma.product.findMany({
      where: body.search
        ? {
            OR: [
              { name: { contains: body.search, mode: "insensitive" } },
              { brand: { contains: body.search, mode: "insensitive" } },
            ],
          }
        : undefined,
      include: { images: true },
      take: 30,
    });
    return NextResponse.json({ items });
  } catch (error) {
    return serverError(error);
  }
}
