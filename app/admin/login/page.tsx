"use client";
import { signIn } from "next-auth/react";
import { FormEvent, useState } from "react";

export default function LoginPage() {
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");
    const result = await signIn("credentials", { email, password, callbackUrl: "/admin" });
    if (result?.error) setError("Invalid credentials");
  }

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="text-3xl font-bold">Admin Login</h1>
      <form onSubmit={onSubmit} className="mt-6 space-y-4 rounded-2xl border border-border p-5">
        <input required name="email" type="email" placeholder="admin@email.com" className="w-full rounded-xl border p-3" />
        <input required name="password" type="password" placeholder="••••••••••" className="w-full rounded-xl border p-3" />
        {error ? <p className="text-red-500">{error}</p> : null}
        <button className="w-full rounded-xl bg-teal-500 py-3 font-medium text-white">Sign in</button>
      </form>
    </div>
  );
}
