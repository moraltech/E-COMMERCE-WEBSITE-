import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/guards";
import { serverError } from "@/lib/api";

export async function GET(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (admin.response) return admin.response;
    const items = await prisma.contentBlock.findMany({
      orderBy: { updatedAt: "desc" },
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
    const body = (await req.json()) as {
      key: string;
      title: string;
      content: object;
    };
    const item = await prisma.contentBlock.upsert({
      where: { key: body.key },
      update: {
        title: body.title,
        content: body.content,
      },
      create: {
        key: body.key,
        title: body.title,
        content: body.content,
      },
    });
    return NextResponse.json(item);
  } catch (error) {
    return serverError(error);
  }
}
