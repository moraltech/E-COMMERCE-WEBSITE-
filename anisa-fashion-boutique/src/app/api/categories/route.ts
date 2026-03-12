import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/guards";
import { serverError } from "@/lib/api";
import { slugify } from "@/lib/utils";

export async function GET() {
  try {
    const items = await prisma.category.findMany({
      include: { children: true },
      orderBy: { displayOrder: "asc" },
    });
    return NextResponse.json({ items });
  } catch (error) {
    return serverError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (admin.response) return admin.response;
    const body = (await req.json()) as { name: string; parentId?: string | null; image?: string };

    if (!body.name) return NextResponse.json({ error: "Name is required." }, { status: 400 });
    const category = await prisma.category.create({
      data: {
        name: body.name,
        slug: slugify(body.name),
        parentId: body.parentId ?? null,
        image: body.image,
      },
    });

    return NextResponse.json(category);
  } catch (error) {
    return serverError(error);
  }
}
