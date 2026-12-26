"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const input = "w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-green-600";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password"));
    if (password.length < 6 || !/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
      return setPasswordError("Use 6+ characters with one uppercase and one lowercase letter");
    }
    setPasswordError("");
    setLoading(true);
    const { error } = await authClient.signUp.email({
      name: String(form.get("name")),
      email: String(form.get("email")),
      image: String(form.get("image")),
      password,
      role: String(form.get("role")),
    });
    setLoading(false);
    if (error) return void toast.error(error.message || "Registration failed");
    toast.success("Account created. Please log in.");
    router.push("/login");
  }

  return (
    <main className="grid min-h-screen place-items-center bg-green-50 p-4 text-gray-900">
      <div className="w-full max-w-md space-y-4 rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-green-700">Register</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" placeholder="Name" required className={input} />
          <input name="email" type="email" placeholder="Email" required className={input} />
          <input name="image" type="url" placeholder="Photo URL" required className={input} />
          <input name="password" type="password" placeholder="Password" required className={input} />
          {passwordError && <p className="text-sm text-red-600">{passwordError}</p>}
          <select name="role" className={input}>
            <option value="customer">Normal User</option>
            <option value="manager">Store Manager</option>
          </select>
          <button disabled={loading} className="w-full rounded-lg bg-green-700 py-2 font-semibold text-white disabled:opacity-60">
            {loading ? "Creating..." : "Register"}
          </button>
        </form>
        <button
          onClick={() => authClient.signIn.social({ provider: "google", callbackURL: "/" })}
          className="w-full rounded-lg border border-gray-300 py-2 font-semibold"
        >
          Continue with Google
        </button>
        <p className="text-center text-sm">
          Have an account? <Link href="/login" className="font-semibold text-green-700">Login</Link>
        </p>
      </div>
    </main>
  );
}