"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent } from "react";

const sizes = ["XS", "S", "M", "L", "XL", "4Y", "6Y", "8Y"];
const colors = ["Black", "White", "Beige", "Blue", "Pink", "Olive", "Emerald"];
const occasions = ["Party", "Work", "Casual", "Workout", "Daily"];
const styles = ["Elegant", "Smart Casual", "Minimal", "Streetwear", "Activewear", "Beauty"];

export function FilterSidebar() {
  const params = useSearchParams();
  const router = useRouter();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const next = new URLSearchParams(params.toString());
    const fields = ["size", "color", "brand", "occasion", "style", "minPrice", "maxPrice"];
    fields.forEach((field) => {
      const value = formData.get(field)?.toString().trim();
      if (value) next.set(field, value);
      else next.delete(field);
    });
    router.push(`/shop?${next.toString()}`);
  }

  function reset() {
    const next = new URLSearchParams(params.toString());
    ["size", "color", "brand", "occasion", "style", "minPrice", "maxPrice"].forEach((field) =>
      next.delete(field),
    );
    router.push(`/shop?${next.toString()}`);
  }

  return (
    <aside className="rounded-md border border-gray-200 p-4">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide">Filters</h2>
      <form onSubmit={onSubmit} className="space-y-4 text-sm">
        <div>
          <label className="mb-1 block font-medium">Size</label>
          <select name="size" defaultValue={params.get("size") ?? ""} className="w-full rounded border px-3 py-2">
            <option value="">All</option>
            {sizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block font-medium">Color</label>
          <select name="color" defaultValue={params.get("color") ?? ""} className="w-full rounded border px-3 py-2">
            <option value="">All</option>
            {colors.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block font-medium">Brand</label>
          <input
            name="brand"
            defaultValue={params.get("brand") ?? ""}
            placeholder="ANISA Studio"
            className="w-full rounded border px-3 py-2"
          />
        </div>
        <div>
          <label className="mb-1 block font-medium">Occasion</label>
          <select
            name="occasion"
            defaultValue={params.get("occasion") ?? ""}
            className="w-full rounded border px-3 py-2"
          >
            <option value="">All</option>
            {occasions.map((occasion) => (
              <option key={occasion} value={occasion}>
                {occasion}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block font-medium">Style</label>
          <select name="style" defaultValue={params.get("style") ?? ""} className="w-full rounded border px-3 py-2">
            <option value="">All</option>
            {styles.map((style) => (
              <option key={style} value={style}>
                {style}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="mb-1 block font-medium">Min</label>
            <input
              name="minPrice"
              type="number"
              defaultValue={params.get("minPrice") ?? ""}
              className="w-full rounded border px-3 py-2"
            />
          </div>
          <div>
            <label className="mb-1 block font-medium">Max</label>
            <input
              name="maxPrice"
              type="number"
              defaultValue={params.get("maxPrice") ?? ""}
              className="w-full rounded border px-3 py-2"
            />
          </div>
        </div>
        <div className="flex gap-2">
          <button type="submit" className="btn-primary flex-1">
            Apply
          </button>
          <button type="button" className="btn-outline flex-1" onClick={reset}>
            Reset
          </button>
        </div>
      </form>
    </aside>
  );
}
