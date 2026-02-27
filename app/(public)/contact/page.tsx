"use client";

import { FormEvent, useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    const result = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    setStatus(result.ok ? "Message sent" : "Submission failed");
  }

  return (
    <section className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-4xl font-bold">Contact</h1>
      <form onSubmit={onSubmit} className="mt-6 space-y-3 rounded-2xl border border-border bg-card p-5">
        <input aria-label="Name" name="name" required className="w-full rounded-xl border p-3" placeholder="Your name" />
        <input aria-label="Email" type="email" name="email" required className="w-full rounded-xl border p-3" placeholder="Email" />
        <textarea aria-label="Message" name="message" required minLength={10} className="min-h-36 w-full rounded-xl border p-3" placeholder="Tell me about your project" />
        <button className="rounded-xl bg-teal-500 px-4 py-2 font-medium text-white">Send</button>
        {status ? <p className="text-sm">{status}</p> : null}
      </form>
    </section>
  );
}
