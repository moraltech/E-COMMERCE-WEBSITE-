import { PaymentProvider, PaymentStatus, Prisma } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { checkoutSchema } from "@/lib/validations";
import { getCurrentUserFromRequest } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { orderNumber } from "@/lib/utils";
import { sendEmail } from "@/lib/email";
import { serverError, tooManyRequests, withRateLimit } from "@/lib/api";

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUserFromRequest(req);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const items = await prisma.order.findMany({
      where: { userId: user.id },
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ items });
  } catch (error) {
    return serverError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const rate = withRateLimit(req);
    if (!rate.success) return tooManyRequests();

    const parsed = checkoutSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid checkout payload" }, { status: 400 });
    }

    const payload = parsed.data;
    const user = await getCurrentUserFromRequest(req);

    const productIds = payload.cartItems.map((item) => item.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds }, isActive: true },
      include: { variants: true },
    });

    if (products.length !== productIds.length) {
      return NextResponse.json({ error: "One or more products are unavailable." }, { status: 400 });
    }

    const lineItems = payload.cartItems.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) throw new Error("Missing product.");
      const variant = product.variants.find((v) => v.size === item.size && v.color === item.color);
      const base = Number(product.salePrice ?? product.price);
      const unitPrice = base + Number(variant?.priceDelta ?? 0);
      return {
        product,
        quantity: item.quantity,
        unitPrice,
        totalPrice: unitPrice * item.quantity,
      };
    });

    const subtotal = lineItems.reduce((sum, item) => sum + item.totalPrice, 0);
    const shippingCost = subtotal >= 99 ? 0 : 8;
    const tax = subtotal * 0.08;

    let discount = 0;
    if (payload.couponCode) {
      const coupon = await prisma.coupon.findUnique({ where: { code: payload.couponCode } });
      const validDate =
        (!coupon?.startsAt || coupon.startsAt <= new Date()) &&
        (!coupon?.endsAt || coupon.endsAt >= new Date());
      if (coupon?.isActive && validDate) {
        if (coupon.discountPercent) discount = subtotal * (coupon.discountPercent / 100);
        if (coupon.discountAmount) discount = Number(coupon.discountAmount);
      }
    }

    const total = subtotal + shippingCost + tax - discount;

    const order = await prisma.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          orderNumber: orderNumber(),
          userId: user?.id,
          email: payload.email,
          firstName: payload.firstName,
          lastName: payload.lastName,
          shippingAddressLine1: payload.shippingAddress.line1,
          shippingAddressLine2: payload.shippingAddress.line2,
          shippingCity: payload.shippingAddress.city,
          shippingState: payload.shippingAddress.state,
          shippingPostalCode: payload.shippingAddress.postalCode,
          shippingCountry: payload.shippingAddress.country,
          shippingMethod: payload.shippingMethod,
          billingAddressLine1: payload.billingAddress.line1,
          billingAddressLine2: payload.billingAddress.line2,
          billingCity: payload.billingAddress.city,
          billingState: payload.billingAddress.state,
          billingPostalCode: payload.billingAddress.postalCode,
          billingCountry: payload.billingAddress.country,
          subtotal: new Prisma.Decimal(subtotal.toFixed(2)),
          shippingCost: new Prisma.Decimal(shippingCost.toFixed(2)),
          tax: new Prisma.Decimal(tax.toFixed(2)),
          discount: new Prisma.Decimal(discount.toFixed(2)),
          total: new Prisma.Decimal(total.toFixed(2)),
          paymentProvider: payload.paymentProvider as PaymentProvider,
          paymentStatus: PaymentStatus.PENDING,
          estimatedDeliveryAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5),
          items: {
            create: lineItems.map((item) => ({
              productId: item.product.id,
              productName: item.product.name,
              productSku: item.product.sku,
              quantity: item.quantity,
              unitPrice: new Prisma.Decimal(item.unitPrice.toFixed(2)),
              totalPrice: new Prisma.Decimal(item.totalPrice.toFixed(2)),
            })),
          },
        },
      });

      for (const line of lineItems) {
        await tx.product.update({
          where: { id: line.product.id },
          data: { stock: { decrement: line.quantity } },
        });
      }

      return created;
    });

    await sendEmail({
      to: order.email,
      subject: `Your ANISA order ${order.orderNumber}`,
      html: `<h2>Thanks for shopping with ANISA!</h2><p>Your order <strong>${order.orderNumber}</strong> has been placed.</p>`,
    });

    return NextResponse.json({
      id: order.id,
      orderNumber: order.orderNumber,
      total: order.total.toString(),
      status: order.status,
    });
  } catch (error) {
    return serverError(error);
  }
}
