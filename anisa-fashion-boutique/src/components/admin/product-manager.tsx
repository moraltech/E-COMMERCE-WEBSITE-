"use client";

import { FormEvent, useState } from "react";

type Product = {
  id: string;
  name: string;
  slug: string;
  sku: string;
  stock: number;
};

export function ProductManager({ initialProducts }: { initialProducts: Product[] }) {
  const [products, setProducts] = useState(initialProducts);
  const [loading, setLoading] = useState(false);

  async function refresh() {
    const response = await fetch("/api/products");
    const data = (await response.json()) as { items: Product[] };
    setProducts(data.items);
  }

  async function addProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData(event.currentTarget);
    await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        slug: formData.get("slug"),
        sku: formData.get("sku"),
        brand: formData.get("brand"),
        description: formData.get("description"),
        fabricCare: formData.get("fabricCare"),
        style: formData.get("style"),
        occasion: formData.get("occasion"),
        gender: formData.get("gender"),
        categorySlug: formData.get("categorySlug"),
        price: Number(formData.get("price")),
        salePrice: Number(formData.get("salePrice")) || null,
        stock: Number(formData.get("stock")),
      }),
    });
    setLoading(false);
    event.currentTarget.reset();
    await refresh();
  }

  async function removeProduct(id: string) {
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    await refresh();
  }

  return (
    <div className="space-y-6">
      <form onSubmit={addProduct} className="rounded border border-gray-200 bg-white p-4">
        <h2 className="text-lg font-semibold">Add Product</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <input name="name" required placeholder="Name" className="rounded border px-3 py-2" />
          <input name="slug" required placeholder="Slug" className="rounded border px-3 py-2" />
          <input name="sku" required placeholder="SKU" className="rounded border px-3 py-2" />
          <input name="brand" required placeholder="Brand" className="rounded border px-3 py-2" />
          <input name="categorySlug" required placeholder="Category slug" className="rounded border px-3 py-2" />
          <input name="gender" required placeholder="Gender category" className="rounded border px-3 py-2" />
          <input name="style" required placeholder="Style" className="rounded border px-3 py-2" />
          <input name="occasion" required placeholder="Occasion" className="rounded border px-3 py-2" />
          <input name="price" required type="number" step="0.01" placeholder="Price" className="rounded border px-3 py-2" />
          <input
            name="salePrice"
            type="number"
            step="0.01"
            placeholder="Sale price"
            className="rounded border px-3 py-2"
          />
          <input name="stock" required type="number" placeholder="Stock" className="rounded border px-3 py-2" />
          <input
            name="fabricCare"
            required
            placeholder="Fabric & care"
            className="rounded border px-3 py-2"
          />
        </div>
        <textarea
          name="description"
          required
          placeholder="Description"
          className="mt-3 min-h-24 w-full rounded border px-3 py-2"
        />
        <button className="btn-primary mt-3" disabled={loading}>
          {loading ? "Saving..." : "Save Product"}
        </button>
      </form>

      <div className="rounded border border-gray-200 bg-white p-4">
        <h2 className="text-lg font-semibold">Product List</h2>
        <div className="mt-3 space-y-2">
          {products.map((product) => (
            <div key={product.id} className="flex flex-wrap items-center justify-between gap-3 rounded border p-3">
              <div>
                <p className="font-semibold">{product.name}</p>
                <p className="text-xs text-gray-500">
                  {product.sku} · {product.slug} · stock {product.stock}
                </p>
              </div>
              <button className="rounded border border-red-300 px-3 py-1 text-sm text-red-600" onClick={() => removeProduct(product.id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
