"use client";
import Skeleton from "@/components/Skeleton";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

type Order = { _id: string; orderNumber: string; createdAt: string; total: number;
  status: string; paymentStatus: string; delivery: { name: string; phone: string; address: string } };
const statuses = ["pending", "confirmed", "processing", "ready", "out_for_delivery", "delivered", "cancelled"];

export default function ManageOrdersPage() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const load = useCallback(
    () => fetch("/api/manager/orders").then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setOrders).catch(() => { setOrders([]); toast.error("Could not load orders"); }),
    [],
  );
  useEffect(() => { load(); }, [load]);

  async function update(id: string, status: string) {
    const res = await fetch(`/api/manager/orders/${id}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (res.ok) toast.success(data.message);
    else toast.error(data.message);
    load();
  }

  if (!orders) return <Skeleton />;
  if (!orders.length) return <p>No orders have been placed.</p>;

  return (
    <div className="space-y-3">
      {orders.map((o) => (
        <div key={o._id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 text-sm shadow">
          <div>
            <p className="font-bold">{o.orderNumber}</p>
            <p>{o.delivery.name}, {o.delivery.phone}, {o.delivery.address}</p>
            <p>{new Date(o.createdAt).toLocaleDateString()} · ৳{o.total} · {o.paymentStatus}</p>
          </div>
          <select aria-label="Order status" value={o.status} onChange={(e) => update(o._id, e.target.value)}
            disabled={["delivered", "cancelled"].includes(o.status)} className="rounded-lg border p-2">
            {statuses.map((s) => <option key={s} value={s} disabled={s === "pending"}>{s}</option>)}
          </select>
        </div>
      ))}
    </div>
  );
}