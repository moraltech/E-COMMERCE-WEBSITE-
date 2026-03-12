"use client";

import { FormEvent, useEffect, useState } from "react";

type ContentBlock = {
  id: string;
  key: string;
  title: string;
  isActive: boolean;
};

export default function AdminCmsPage() {
  const [blocks, setBlocks] = useState<ContentBlock[]>([]);

  async function load() {
    const response = await fetch("/api/admin/content");
    const data = (await response.json()) as { items: ContentBlock[] };
    setBlocks(data.items);
  }

  useEffect(() => {
    fetch("/api/admin/content")
      .then((response) => response.json())
      .then((data: { items: ContentBlock[] }) => setBlocks(data.items))
      .catch(() => setBlocks([]));
  }, []);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const content = formData.get("content")?.toString() ?? "{}";
    await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        key: formData.get("key"),
        title: formData.get("title"),
        content: JSON.parse(content),
      }),
    });
    event.currentTarget.reset();
    await load();
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">CMS</h1>
      <form onSubmit={save} className="rounded border border-gray-200 bg-white p-4">
        <h2 className="text-lg font-semibold">Manage Homepage Banners / Content</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <input name="key" required placeholder="homepage.promo" className="rounded border px-3 py-2" />
          <input name="title" required placeholder="Homepage Promo" className="rounded border px-3 py-2" />
        </div>
        <textarea
          name="content"
          required
          placeholder='{"title":"Spring Flash Sale","cta":"/shop"}'
          className="mt-3 min-h-28 w-full rounded border px-3 py-2 font-mono text-xs"
        />
        <button className="btn-primary mt-3">Save Content</button>
      </form>

      <div className="rounded border border-gray-200 bg-white p-4">
        <h2 className="text-lg font-semibold">Content Blocks</h2>
        <div className="mt-3 space-y-2">
          {blocks.map((block) => (
            <div key={block.id} className="rounded border p-3 text-sm">
              <p className="font-semibold">{block.title}</p>
              <p className="text-xs text-gray-500">{block.key}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
