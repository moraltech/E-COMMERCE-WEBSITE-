"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AccountSettingsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function logout() {
    setLoading(true);
    await fetch("/api/auth/logout", { method: "POST" });
    setLoading(false);
    router.push("/account/login");
    router.refresh();
  }

  return (
    <div className="rounded border border-gray-200 p-5">
      <h1 className="text-2xl font-semibold">Account Settings</h1>
      <p className="mt-3 text-sm text-gray-600">
        Manage saved addresses, communication preferences, and password settings from this section.
      </p>
      <div className="mt-6 space-y-3">
        <button className="btn-outline">Manage Addresses</button>
        <button className="btn-outline">Communication Preferences</button>
        <button className="btn-outline">Change Password</button>
      </div>
      <button className="btn-primary mt-6" onClick={logout} disabled={loading}>
        {loading ? "Signing out..." : "Sign Out"}
      </button>
    </div>
  );
}
