"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, ShoppingCart, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import Logo from "@/components/Logo";

export default function Navbar() {
  const { data: session, isPending } = authClient.useSession();
  const pathname = usePathname();

  const [menu, setMenu] = useState(false);
  const [profile, setProfile] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const user = session?.user;
  const userId = user?.id;

  useEffect(() => {
    if (!userId) return;
    const load = () =>
      fetch("/api/cart")
        .then((r) => (r.ok ? r.json() : { count: 0 }))
        .then((d) => setCartCount(d.count))
        .catch(() => {});
    load();
    window.addEventListener("cart-updated", load);
    return () => window.removeEventListener("cart-updated", load);
  }, [userId]);

  const links = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    ...(isPending
      ? []
      : user
        ? [{ href: "/dashboard", label: "Dashboard" }]
        : [
            { href: "/login", label: "Login" },
            { href: "/register", label: "Register" },
          ]),
  ];

  const close = () => {
    setMenu(false);
    setProfile(false);
  };

  async function logout() {
    await authClient.signOut();
    window.location.href = "/";
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E9DE] bg-[#FBFAF5] text-[#263C2D] shadow-sm">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center gap-5 px-4 py-3">
        {/* Logo */}
        <div className="mr-auto">
          <Logo />
        </div>

        {/* Navigation Links */}
        <div
          className={`${
            menu ? "flex" : "hidden"
          } order-last w-full flex-col gap-4 border-t border-[#E5E9DE] pt-4 md:order-none md:flex md:w-auto md:flex-row md:items-center md:gap-8 md:border-0 md:pt-0`}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={close}
              className={`text-sm font-medium transition-colors ${
                pathname === l.href
                  ? "font-bold text-[#315C42]"
                  : "text-[#58675A] hover:text-[#315C42]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Cart */}
        <Link
          href="/cart"
          onClick={close}
          aria-label="Cart"
          className="relative rounded-full p-2 text-[#315C42] transition hover:bg-[#E9EFE4]"
        >
          <ShoppingCart size={22} />
          <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#D99A55] px-1 text-xs font-bold text-[#263C2D]">
            {userId ? cartCount : 0}
          </span>
        </Link>

        {/* Profile */}
        {user && (
          <div className="relative">
            <button
              onClick={() => setProfile(!profile)}
              aria-label="Profile menu"
              className="grid h-10 w-10 place-items-center rounded-full bg-[#315C42] font-semibold text-white transition hover:bg-[#264A34]"
            >
              {user.name.charAt(0).toUpperCase()}
            </button>

            {profile && (
              <div className="absolute right-0 mt-3 w-56 rounded-xl border border-[#E5E9DE] bg-white p-4 shadow-xl">
                <p className="truncate font-semibold text-[#315C42]">{user.name}</p>
                <p className="mb-3 truncate text-sm text-[#58675A]">{user.email}</p>
                <div className="border-t border-[#E5E9DE] pt-3">
                  <button
                    onClick={logout}
                    className="text-sm font-medium text-red-600 transition hover:text-red-800"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Mobile Menu */}
        <button
          onClick={() => setMenu(!menu)}
          aria-label="Menu"
          className="rounded-lg p-2 text-[#315C42] transition hover:bg-[#E9EFE4] md:hidden"
        >
          {menu ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>
    </header>
  );
}