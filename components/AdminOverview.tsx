"use client";
import Skeleton from "@/components/Skeleton";
import { useEffect, useState } from "react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type Data = { stats: Record<string, number>; chart: { name: string; value: number }[] };

export default function AdminOverview() {
  const [data, setData] = useState<Data | null>(null);
  useEffect(() => {
    fetch("/api/admin/overview").then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setData).catch(() => setData({ stats: {}, chart: [] }));
  }, []);
  if (!data) return <Skeleton />;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Object.entries(data.stats).map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-white p-5 shadow">
            <p className="text-sm">{label}</p><p className="text-3xl font-bold">{value}</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl bg-white p-5 shadow">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data.chart}>
            <XAxis dataKey="name" /><YAxis allowDecimals={false} /><Tooltip />
            <Bar dataKey="value" fill="#315C42" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}