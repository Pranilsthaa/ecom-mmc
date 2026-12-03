"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function AdminLogin() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);

    const password = new FormData(event.currentTarget).get("password");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        setError(result?.error ?? "Couldn’t sign in. Try again.");
        setPending(false);
        return;
      }
      router.replace("/admin/images");
      router.refresh();
    } catch {
      setError("Couldn’t sign in. Try again.");
      setPending(false);
    }
  }

  return (
    <main
      id="main-content"
      tabIndex={-1}
      lang="en"
      className="mx-auto w-full max-w-md px-5 py-16 sm:py-24"
    >
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Admin sign-in
      </h1>
      <p className="mt-2 text-muted">
        Enter your password to manage homepage photos.
      </p>
      <form
        method="post"
        action="/api/admin/login"
        onSubmit={signIn}
        className="mt-8 space-y-4"
      >
        <label htmlFor="admin-password" className="block text-sm font-semibold">
          Password
        </label>
        <input
          required
          id="admin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "admin-login-error" : undefined}
          maxLength={256}
          className="w-full rounded-lg border border-border bg-surface px-3 py-3 text-base"
        />
        {error && (
          <p
            id="admin-login-error"
            role="alert"
            className="text-sm text-rose-700 dark:text-rose-300"
          >
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="shop-button w-full disabled:opacity-60"
        >
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
