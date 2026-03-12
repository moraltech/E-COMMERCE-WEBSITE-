import { Prisma } from "@prisma/client";
import { parse } from "csv-parse/sync";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/guards";
import { serverError } from "@/lib/api";
import { slugify } from "@/lib/utils";

type CSVRow = {
  name: string;
  sku: string;
  brand: string;
  categorySlug: string;
  price: string;
  stock: string;
};

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (admin.response) return admin.response;
    const body = (await req.json()) as { csv: string };
    if (!body.csv) return NextResponse.json({ error: "Missing csv payload" }, { status: 400 });

    const records = parse(body.csv, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
    }) as CSVRow[];

    const results = [];
    for (const row of records) {
      const category = await prisma.category.findUnique({ where: { slug: row.categorySlug } });
      if (!category) continue;

      const item = await prisma.product.upsert({
        where: { sku: row.sku },
        update: {
          name: row.name,
          brand: row.brand,
          categoryId: category.id,
          price: new Prisma.Decimal(Number(row.price).toFixed(2)),
          stock: Number(row.stock),
        },
        create: {
          name: row.name,
          slug: slugify(row.name),
          sku: row.sku,
          brand: row.brand,
          categoryId: category.id,
          description: `${row.name} imported from CSV`,
          fabricCare: "Refer to care label",
          style: "Imported",
          occasion: "General",
          gender: category.name,
          price: new Prisma.Decimal(Number(row.price).toFixed(2)),
          stock: Number(row.stock),
          images: {
            create: [
              {
                url: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1200&auto=format&fit=crop",
                altText: row.name,
              },
            ],
          },
        },
      });
      results.push(item.id);
    }

    return NextResponse.json({ imported: results.length });
  } catch (error) {
    return serverError(error);
  }
}
