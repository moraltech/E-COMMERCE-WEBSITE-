"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { label: "Dashboard", href: "/admin" },
  { label: "Products", href: "/admin/products" },
  { label: "Orders", href: "/admin/orders" },
  { label: "Customers", href: "/admin/customers" },
  { label: "Inventory", href: "/admin/inventory" },
  { label: "Promotions", href: "/admin/promotions" },
  { label: "CMS", href: "/admin/cms" },
  { label: "Analytics", href: "/admin/analytics" },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-x py-8">
        <div className="grid gap-6 md:grid-cols-[220px_1fr]">
          <aside className="rounded-md border border-gray-200 bg-white p-4">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide">Admin Panel</h2>
            <nav className="space-y-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "block rounded px-3 py-2 text-sm",
                    pathname === link.href ? "bg-black text-white" : "text-gray-700 hover:bg-gray-100",
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </aside>
          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}
