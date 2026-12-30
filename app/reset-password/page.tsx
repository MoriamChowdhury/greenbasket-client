"use client";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function ResetPasswordPage() {
  const router = useRouter();

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const token = new URLSearchParams(window.location.search).get("token");
    if (!token) return void toast.error("This link is invalid or expired");
    const newPassword = String(new FormData(e.currentTarget).get("password"));
    const { error } = await authClient.resetPassword({ newPassword, token });
    if (error) return void toast.error(error.message || "Reset failed");
    toast.success("Password changed. Please log in.");
    router.push("/login");
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#F5F3E9] px-4 text-[#263C2D]">
      <form onSubmit={submit} className="w-full max-w-md space-y-4 rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="text-2xl font-extrabold text-[#315C42]">New Password</h1>
        <input name="password" type="password" required minLength={6} placeholder="New password" aria-label="New password" className="w-full rounded-xl border px-4 py-3" />
        <p className="text-sm">6+ characters with one uppercase and one lowercase letter.</p>
        <button className="w-full rounded-xl bg-[#315C42] py-3 font-bold text-white">Reset Password</button>
      </form>
    </main>
  );
}