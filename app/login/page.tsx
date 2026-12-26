"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import Logo from "@/components/Logo";
import FloatingLeaves from "@/components/FloatingLeaves";

const input = "w-full rounded-xl border border-[#E1E6DB] bg-[#F8F8F2] py-3.5 pl-12 pr-12 text-sm text-[#315C42] outline-none focus:border-[#78936B] focus:ring-4 focus:ring-[#78936B]/10";
const icon = "absolute left-4 top-1/2 -translate-y-1/2 text-[#58675A]";

function getRedirectPath() {
  const params = new URLSearchParams(window.location.search);
  const path = params.get("callbackUrl") || params.get("redirect");
  return path && path.startsWith("/") && !path.startsWith("//") && !path.includes("\\") ? path : "/";
}

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setLoading(true);
    try {
      const { error } = await authClient.signIn.email({
        email: String(form.get("email")),
        password: String(form.get("password")),
        rememberMe: form.get("remember") === "on",
      });
      if (error) return void toast.error(error.message || "Login failed");
      toast.success("Welcome back to GreenBasket!");
      router.push(getRedirectPath());
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: getRedirectPath() });
    if (error) toast.error(error.message || "Google login failed");
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#F5F3E9] px-4 py-10">
      <FloatingLeaves />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 w-full max-w-[460px]"
      >
        <div className="rounded-[30px] border border-[#E4E6D9] bg-[#FFFDF7] p-7 shadow-xl sm:p-10">
          <div className="mb-7 flex justify-center"><Logo /></div>
          <div className="mb-7 text-center">
            <h1 className="text-4xl font-extrabold text-[#315C42]">Sign in.</h1>
            <p className="mt-3 text-sm text-[#58675A]">Your fresh shopping journey continues here.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <Mail size={18} className={icon} />
              <input name="email" type="email" placeholder="Email address" aria-label="Email" required className={input} />
            </div>

            <div className="relative">
              <LockKeyhole size={18} className={icon} />
              <input name="password" type={showPassword ? "text" : "password"} placeholder="Password" aria-label="Password" required className={input} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Show or hide password"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#58675A]">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="flex items-center justify-between text-sm text-[#58675A]">
              <label className="flex items-center gap-2">
                <input name="remember" type="checkbox" defaultChecked className="h-4 w-4 accent-[#315C42]" />
                Remember me
              </label>
              <button type="button" onClick={() => toast("Password reset coming soon")} className="font-semibold text-[#315C42]">
                Forgot password?
              </button>
            </div>

            <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#315C42] py-4 text-sm font-bold text-white disabled:opacity-60">
              {loading ? "Signing in..." : <>Sign In <ArrowRight size={18} /></>}
            </motion.button>
          </form>

          <p className="my-5 text-center text-xs font-semibold text-[#58675A]">OR</p>

          <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} type="button" onClick={handleGoogle}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#E1E6DB] bg-white py-3.5 text-sm font-semibold text-[#354D3B]">
            <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.74 7.18l7.73 6C44.43 37.97 46.98 31.85 46.98 24.55Z" />
              <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19Z" />
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.45-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
            </svg>
            Continue with Google
          </motion.button>

          <p className="mt-7 text-center text-sm text-[#58675A]">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="font-bold text-[#315C42]">Create account</Link>
          </p>
        </div>
      </motion.div>
    </main>
  );
}