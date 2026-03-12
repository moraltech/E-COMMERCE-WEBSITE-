"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CURRENCIES, LANGUAGES, NAV_CATEGORIES } from "@/lib/constants";
import { useCartStore } from "@/store/cart-store";
import { useUIStore } from "@/store/ui-store";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [focused, setFocused] = useState(false);
  const items = useCartStore((state) => state.items);
  const currency = useUIStore((state) => state.currency);
  const language = useUIStore((state) => state.language);
  const setCurrency = useUIStore((state) => state.setCurrency);
  const setLanguage = useUIStore((state) => state.setLanguage);
  const wishlist = useUIStore((state) => state.wishlist);

  const itemCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);

  const quickSearch = [
    "satin dress",
    "blazer",
    "leggings",
    "kids set",
    "serum",
    "polo",
  ].filter((item) => item.includes(search.toLowerCase()) && search.length > 0);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="container-x">
        <div className="flex items-center justify-between gap-3 py-4">
          <button
            className="inline-flex rounded-md border border-gray-300 px-3 py-2 text-xs md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Open menu"
          >
            Menu
          </button>

          <Link href="/" className="text-xl font-bold tracking-[0.15em]">
            ANISA
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            {NAV_CATEGORIES.map((category) => (
              <div key={category.label} className="group relative">
                <Link href={category.href} className="hover:text-gray-600">
                  {category.label}
                </Link>
                <div className="invisible absolute left-0 top-full z-30 mt-2 w-56 rounded-md border border-gray-200 bg-white p-4 opacity-0 shadow-md transition-all group-hover:visible group-hover:opacity-100">
                  {category.sub.map((subItem) => (
                    <Link
                      key={subItem}
                      className="block py-1 text-sm text-gray-600 hover:text-black"
                      href={`/shop?category=${category.label.toLowerCase()}&style=${encodeURIComponent(subItem)}`}
                    >
                      {subItem}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3 text-sm">
            <Link href="/account">Account</Link>
            <Link href="/account/wishlist">Wishlist ({wishlist.length})</Link>
            <Link href="/cart">Cart ({itemCount})</Link>
          </div>
        </div>

        <div className="relative mb-4 flex flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1">
            <input
              className="w-full rounded-md border border-gray-300 px-4 py-2 text-sm outline-none focus:border-gray-500"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 120)}
              placeholder="Search dresses, tops, sportwear..."
            />
            {focused && quickSearch.length > 0 && (
              <div className="absolute left-0 right-0 top-[110%] z-20 rounded-md border border-gray-200 bg-white p-2 shadow-lg">
                {quickSearch.map((suggestion) => (
                  <Link
                    key={suggestion}
                    href={`/shop?search=${encodeURIComponent(suggestion)}`}
                    className="block rounded px-3 py-2 text-sm hover:bg-gray-100"
                  >
                    {suggestion}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <select
              className="rounded-md border border-gray-300 px-2 py-2 text-xs"
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              aria-label="Language selector"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
            <select
              className="rounded-md border border-gray-300 px-2 py-2 text-xs"
              value={currency}
              onChange={(event) => setCurrency(event.target.value)}
              aria-label="Currency selector"
            >
              {CURRENCIES.map((curr) => (
                <option key={curr} value={curr}>
                  {curr}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 md:hidden">
          <div className="grid grid-cols-2 gap-3">
            {NAV_CATEGORIES.map((category) => (
              <Link
                key={category.label}
                href={category.href}
                className="rounded border border-gray-200 px-3 py-2 text-sm"
                onClick={() => setMenuOpen(false)}
              >
                {category.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
