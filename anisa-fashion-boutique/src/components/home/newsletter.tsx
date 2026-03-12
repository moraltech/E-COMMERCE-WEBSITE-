"use client";

import { FormEvent, useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    if (response.ok) {
      setMessage("Subscribed successfully. Watch your inbox for exclusive drops.");
      setEmail("");
      return;
    }
    setMessage("Unable to subscribe. Try again later.");
  }

  return (
    <section className="rounded-md bg-black px-6 py-10 text-white md:px-10">
      <div className="max-w-2xl space-y-3">
        <h2 className="text-2xl font-semibold">Join the ANISA Newsletter</h2>
        <p className="text-sm text-gray-300">
          Be first to know about new arrivals, flash sales, and members-only deals.
        </p>
        <form className="flex flex-col gap-3 sm:flex-row" onSubmit={onSubmit}>
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-md border border-gray-700 bg-black px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-white"
            placeholder="you@example.com"
          />
          <button className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-gray-200">
            Subscribe
          </button>
        </form>
        {message && <p className="text-xs text-gray-300">{message}</p>}
      </div>
    </section>
  );
}
