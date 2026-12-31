"use client";
import Skeleton from "@/components/Skeleton";
import { useEffect, useState } from "react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function ManagerOverview() {
  const [stats, setStats] = useState<Record<string, number> | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/manager/overview")
      .then(async (r) => {
        const data = await r.json();
        if (r.ok) setStats(data);
        else setError(data.message);
      })
      .catch(() => setError("Could not load data"));
  }, []);

  if (error) return <p className="text-red-700">{error}</p>;
  if (!stats) return <Skeleton />;
  const chart = ["Available", "Low Stock", "Out of Stock", "Pending", "Completed"]
    .map((name) => ({ name, value: stats[name] }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Object.entries(stats).map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-white p-5 shadow">
            <p className="text-sm">{label}</p><p className="text-3xl font-bold">{value}</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl bg-white p-5 shadow">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={chart}>
            <XAxis dataKey="name" /><YAxis allowDecimals={false} /><Tooltip />
            <Bar dataKey="value" fill="#315C42" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}