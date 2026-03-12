import Link from "next/link";

type Category = {
  id: string;
  name: string;
  slug: string;
};

export function CategoryBanners({ categories }: { categories: Category[] }) {
  return (
    <section>
      <h2 className="mb-5 text-xl font-semibold md:text-2xl">Shop by Category</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {categories.map((category, index) => (
          <Link
            key={category.id}
            href={`/shop?category=${category.slug}`}
            className="group rounded-md border border-gray-200 p-6 transition hover:border-black"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-gray-400">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-4 text-lg font-semibold">{category.name}</h3>
            <p className="mt-2 text-sm text-gray-500 group-hover:text-black">Explore collection →</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
