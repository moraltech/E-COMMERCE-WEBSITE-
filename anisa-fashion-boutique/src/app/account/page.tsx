import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUserFromCookies } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function AccountPage() {
  const user = await getCurrentUserFromCookies();
  if (!user) redirect("/account/login");

  const [ordersCount, wishlistCount] = await Promise.all([
    prisma.order.count({ where: { userId: user.id } }),
    prisma.wishlistItem.count({ where: { userId: user.id } }),
  ]);

  return (
    <div className="space-y-4 rounded border border-gray-200 p-5">
      <h1 className="text-2xl font-semibold">
        Welcome back, {user.firstName} {user.lastName}
      </h1>
      <p className="text-sm text-gray-600">{user.email}</p>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded border p-4">
          <p className="text-xs uppercase tracking-wide text-gray-500">Orders</p>
          <p className="mt-2 text-2xl font-semibold">{ordersCount}</p>
        </div>
        <div className="rounded border p-4">
          <p className="text-xs uppercase tracking-wide text-gray-500">Wishlist</p>
          <p className="mt-2 text-2xl font-semibold">{wishlistCount}</p>
        </div>
        <div className="rounded border p-4">
          <p className="text-xs uppercase tracking-wide text-gray-500">Quick actions</p>
          <Link href="/shop" className="mt-2 inline-block text-sm font-medium">
            Continue shopping →
          </Link>
        </div>
      </div>
    </div>
  );
}
