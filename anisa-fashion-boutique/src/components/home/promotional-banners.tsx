import Link from "next/link";

export function PromotionalBanners() {
  return (
    <section className="grid gap-4 md:grid-cols-2">
      <div className="rounded-md bg-pink-50 p-8">
        <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Flash Sale</p>
        <h3 className="mt-3 text-2xl font-semibold">Up to 40% Off Weekend Edit</h3>
        <p className="mt-2 text-sm text-gray-600">Limited-time styles curated for your next standout look.</p>
        <Link href="/shop?sort=best_selling" className="mt-5 inline-block text-sm font-semibold">
          Shop deals →
        </Link>
      </div>
      <div className="rounded-md bg-emerald-50 p-8">
        <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Buy One Get One</p>
        <h3 className="mt-3 text-2xl font-semibold">Sport Essentials BOGO</h3>
        <p className="mt-2 text-sm text-gray-600">Add two activewear styles and enjoy automatic savings.</p>
        <Link href="/shop?category=sport" className="mt-5 inline-block text-sm font-semibold">
          Explore sport →
        </Link>
      </div>
    </section>
  );
}
