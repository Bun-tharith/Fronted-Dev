"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);
    const body = {
      username: String(formData.get("username") ?? "").trim(),
      password: String(formData.get("password") ?? ""),
    };

    startTransition(async () => {
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });

        // Read as text first so an HTML error page doesn't crash JSON parsing
        const text = await res.text();
        let data: { message?: string } = {};
        try {
          data = JSON.parse(text);
        } catch {
          console.error("Non-JSON response:", res.status, text.slice(0, 200));
          setError(`Server returned status ${res.status}. Check the terminal.`);
          return;
        }

        if (!res.ok) {
          setError(data.message ?? "Login failed");
          return;
        }

        router.push("/");
        router.refresh();
      } catch (err) {
        console.error("Login request failed:", err);
        setError("Could not reach the server. Is npm run dev running?");
      }
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-24 flex max-w-sm flex-col gap-4 p-4"
    >
      <h1 className="text-2xl font-bold">Login</h1>

      <input
        name="username"
        placeholder="Username (try: emilys)"
        autoComplete="username"
        required
        className="rounded border p-2"
      />
      <input
        name="password"
        type="password"
        placeholder="Password (try: emilyspass)"
        autoComplete="current-password"
        required
        className="rounded border p-2"
      />

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={isPending}
        className="rounded bg-black p-2 text-white disabled:opacity-50"
      >
        {isPending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}