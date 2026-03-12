import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-gray-50">
      <div className="container-x grid gap-8 py-12 md:grid-cols-4">
        <div>
          <h3 className="text-lg font-semibold">ANISA Fashion Boutique</h3>
          <p className="mt-3 text-sm text-gray-600">
            Premium fashion essentials inspired by global street and runway trends.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide">Shop</h4>
          <div className="mt-3 space-y-2 text-sm text-gray-600">
            <Link href="/shop?category=women" className="block hover:text-black">
              Women
            </Link>
            <Link href="/shop?category=men" className="block hover:text-black">
              Men
            </Link>
            <Link href="/shop?category=kids" className="block hover:text-black">
              Kids
            </Link>
            <Link href="/shop?category=beauty" className="block hover:text-black">
              Beauty
            </Link>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide">Support</h4>
          <div className="mt-3 space-y-2 text-sm text-gray-600">
            <Link href="/account/orders" className="block hover:text-black">
              Track Orders
            </Link>
            <Link href="/account/settings" className="block hover:text-black">
              Account Settings
            </Link>
            <a className="block hover:text-black" href="mailto:support@anisa.com">
              support@anisa.com
            </a>
            <a className="block hover:text-black" href="tel:+10000000000">
              +1 (000) 000-0000
            </a>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide">About</h4>
          <p className="mt-3 text-sm text-gray-600">
            Built for speed, mobile-first shopping, and premium fashion storytelling.
          </p>
        </div>
      </div>
      <div className="border-t border-gray-200 py-4 text-center text-xs text-gray-600">
        © {new Date().getFullYear()} ANISA Fashion Boutique. All rights reserved.
      </div>
    </footer>
  );
}
