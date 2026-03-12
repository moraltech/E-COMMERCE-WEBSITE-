import Link from "next/link";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="container-x py-8">
      <div className="grid gap-6 md:grid-cols-[220px_1fr]">
        <aside className="rounded border border-gray-200 p-4">
          <h2 className="text-sm font-semibold uppercase tracking-wide">My Account</h2>
          <nav className="mt-4 space-y-2 text-sm">
            <Link href="/account" className="block rounded px-2 py-1 hover:bg-gray-100">
              Dashboard
            </Link>
            <Link href="/account/orders" className="block rounded px-2 py-1 hover:bg-gray-100">
              Order History
            </Link>
            <Link href="/account/wishlist" className="block rounded px-2 py-1 hover:bg-gray-100">
              Wishlist
            </Link>
            <Link href="/account/settings" className="block rounded px-2 py-1 hover:bg-gray-100">
              Settings
            </Link>
          </nav>
        </aside>
        <section>{children}</section>
      </div>
    </main>
  );
}
