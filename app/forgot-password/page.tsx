"use client";
import type { FormEvent } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function ForgotPasswordPage() {
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email"));
    const { error } = await authClient.requestPasswordReset({ email, redirectTo: "/reset-password" });
    if (error) toast.error(error.message || "Request failed");
    else toast.success("If the account exists, a reset link has been sent.");
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#F5F3E9] px-4 text-[#263C2D]">
      <form onSubmit={submit} className="w-full max-w-md space-y-4 rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="text-2xl font-extrabold text-[#315C42]">Forgot Password</h1>
        <input name="email" type="email" required placeholder="Email" aria-label="Email" className="w-full rounded-xl border px-4 py-3" />
        <button className="w-full rounded-xl bg-[#315C42] py-3 font-bold text-white">Send Reset Link</button>
      </form>
    </main>
  );
}