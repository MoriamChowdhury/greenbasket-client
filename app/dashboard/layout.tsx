"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { authClient } from "@/lib/auth-client";

const menus: Record<string, [string, string][]> = {
  customer: [["/dashboard", "Overview"], ["/cart", "My Cart"],["/dashboard/wishlist", "Wishlist"], ["/dashboard/orders", "My Orders"], ["/dashboard/profile", "Profile"]],
    manager: [["/dashboard", "Overview"], ["/dashboard/products", "My Store"], ["/dashboard/add-product", "Add Product"], ["/dashboard/manage-orders", "Orders"], ["/dashboard/profile", "Profile"]],
  admin: [["/dashboard", "Overview"], ["/dashboard/managers", "Managers"], ["/dashboard/transactions", "Transactions"], ["/dashboard/stores", "Stores"], ["/dashboard/profile", "Profile"]],};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = authClient.useSession();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!isPending && !session) router.replace(`/login?redirect=${pathname}`);
  }, [isPending, session, pathname, router]);

  if (!session) return <p className="min-h-screen p-10 text-center">Loading...</p>;

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F3E9] text-[#263C2D] md:flex-row">
      <aside className="flex gap-2 overflow-x-auto bg-[#263F30] p-4 text-white md:w-56 md:flex-col">
        {(menus[session.user.role ?? "customer"] ?? menus.customer).map(([href, label]) => (
          <Link key={href} href={href}
            className={`whitespace-nowrap rounded-lg px-4 py-2 ${pathname === href ? "bg-[#315C42] font-bold" : "hover:bg-white/10"}`}>
            {label}
          </Link>
        ))}
      </aside>
      <div className="min-w-0 flex-1 p-4 md:p-8">{children}</div>
    </div>
  );
}