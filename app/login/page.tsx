"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const input = "w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-green-600";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  const target = () => {
    const path = new URLSearchParams(window.location.search).get("redirect");
    return path && path.startsWith("/") && !path.startsWith("//") && !path.includes("\\") ? path : "/";
  };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setLoading(true);
    const { error } = await authClient.signIn.email({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
    setLoading(false);
    if (error) return void toast.error(error.message || "Login failed");
    window.location.href = target();
  }

  async function handleGoogle() {
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: target() });
    if (error) toast.error(error.message || "Google login failed");
  }

  return (
    <main className="grid min-h-screen place-items-center bg-green-50 p-4 text-gray-900">
      <div className="w-full max-w-md space-y-4 rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-green-700">Login</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="email" type="email" placeholder="Email" required className={input} />
          <input name="password" type="password" placeholder="Password" required className={input} />
          <button type="button" onClick={() => toast("Password reset coming soon")} className="text-sm text-green-700">
            Forgot Password?
          </button>
          <button disabled={loading} className="w-full rounded-lg bg-green-700 py-2 font-semibold text-white disabled:opacity-60">
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <button onClick={handleGoogle} className="w-full rounded-lg border border-gray-300 py-2 font-semibold">
          Continue with Google
        </button>
        <p className="text-center text-sm">
          No account? <Link href="/register" className="font-semibold text-green-700">Register</Link>
        </p>
      </div>
    </main>
  );
}