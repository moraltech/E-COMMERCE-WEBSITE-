"use client";

import { FormEvent, useEffect, useState } from "react";

type Coupon = {
  id: string;
  code: string;
  description: string;
  discountPercent: number | null;
  discountAmount: string | null;
  isActive: boolean;
};

export default function AdminPromotionsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  async function loadCoupons() {
    const response = await fetch("/api/admin/coupons");
    const data = (await response.json()) as { items: Coupon[] };
    setCoupons(data.items);
  }

  useEffect(() => {
    fetch("/api/admin/coupons")
      .then((response) => response.json())
      .then((data: { items: Coupon[] }) => setCoupons(data.items))
      .catch(() => setCoupons([]));
  }, []);

  async function createCoupon(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    await fetch("/api/admin/coupons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code: formData.get("code"),
        description: formData.get("description"),
        discountPercent: Number(formData.get("discountPercent")) || null,
      }),
    });
    event.currentTarget.reset();
    await loadCoupons();
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Promotions</h1>
      <form onSubmit={createCoupon} className="rounded border border-gray-200 bg-white p-4">
        <h2 className="text-lg font-semibold">Create Coupon Code</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          <input name="code" required placeholder="WELCOME10" className="rounded border px-3 py-2" />
          <input name="description" required placeholder="10% off first order" className="rounded border px-3 py-2" />
          <input
            name="discountPercent"
            required
            type="number"
            placeholder="Discount %"
            className="rounded border px-3 py-2"
          />
        </div>
        <button className="btn-primary mt-3">Save coupon</button>
      </form>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded border border-gray-200 bg-white p-4">
          <h2 className="text-lg font-semibold">Coupon Codes</h2>
          <div className="mt-3 space-y-2">
            {coupons.map((coupon) => (
              <div key={coupon.id} className="rounded border p-3 text-sm">
                <p className="font-semibold">{coupon.code}</p>
                <p className="text-gray-600">{coupon.description}</p>
                <p className="text-xs text-gray-500">
                  {coupon.discountPercent ? `${coupon.discountPercent}% off` : "Fixed amount"} ·{" "}
                  {coupon.isActive ? "Active" : "Inactive"}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded border border-gray-200 bg-white p-4">
          <h2 className="text-lg font-semibold">Campaign Templates</h2>
          <div className="mt-3 space-y-3 text-sm text-gray-700">
            <p>• Buy One Get One: assign product set and auto-apply at checkout.</p>
            <p>• Flash Sale: schedule start/end time with homepage banner activation.</p>
            <p>• Referral Program: reward referrer and referred customer with store credit.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
