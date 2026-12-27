"use client";
import { useEffect, useState } from "react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { authClient } from "@/lib/auth-client";
import ManagerOverview from "@/components/ManagerOverview";
import AdminOverview from "@/components/AdminOverview";

type Data = {
  byStatus: { _id: string; count: number }[];
  recent: { _id: string; orderNumber: string; total: number; status: string }[];
};
const card = "rounded-2xl bg-white p-5 shadow";

export default function OverviewPage() {
  const { data: session } = authClient.useSession();
  const [data, setData] = useState<Data | null>(null);
  const role = session?.user.role;

  useEffect(() => {
    if (role !== "customer") return;
    fetch("/api/my/overview")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setData)
      .catch(() => setData({ byStatus: [], recent: [] }));
  }, [role]);

  if (role === "manager") return <ManagerOverview />;
    if (role === "admin") return <AdminOverview />;
  if (role !== "customer") return <h1 className="text-2xl font-bold">Welcome, {session?.user.name}</h1>;
  if (!data) return <div className="h-40 animate-pulse rounded-2xl bg-[#E9EFE4]" />;

  const count = (list: string[]) =>
    data.byStatus.filter((s) => list.includes(s._id)).reduce((n, s) => n + s.count, 0);
  const stats = [
    ["Total Orders", data.byStatus.reduce((n, s) => n + s.count, 0)],
    ["Pending", count(["pending", "confirmed", "processing", "ready", "out_for_delivery"])],
    ["Completed", count(["delivered"])],
    ["Cancelled", count(["cancelled"])],
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className={card}>
            <p className="text-sm">{label}</p>
            <p className="text-3xl font-bold">{value}</p>
          </div>
        ))}
      </div>
      <div className={card}>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data.byStatus}>
            <XAxis dataKey="_id" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" fill="#315C42" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className={card}>
        <h2 className="mb-3 font-bold">Recent Orders</h2>
        {data.recent.length === 0 && <p>No orders yet.</p>}
        {data.recent.map((o) => (
          <p key={o._id} className="flex flex-wrap justify-between gap-2 border-t py-2 text-sm">
            <span>{o.orderNumber}</span>
            <span>৳{o.total}</span>
            <span>{o.status}</span>
          </p>
        ))}
      </div>
    </div>
  );
}