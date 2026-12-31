"use client";
import Skeleton from "@/components/Skeleton";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

type Order = {
  _id: string; orderNumber: string; createdAt: string; total: number;
  status: string; paymentStatus: string; paymentMethod: string; store?: { name: string };
};

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const load = useCallback(
    () => fetch("/api/my/orders").then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setOrders).catch(() => { setOrders([]); toast.error("Could not load orders"); }),
    [],
  );
  useEffect(() => { load(); }, [load]);

  async function cancel(id: string) {
    const res = await fetch(`/api/my/orders/${id}/cancel`, { method: "PATCH" });
    const data = await res.json();
    if (res.ok) toast.success(data.message);
    else toast.error(data.message);
    load();
  }

  if (!orders) return <Skeleton />;
  if (!orders.length) return <p>No orders have been placed.</p>;

  return (
    <div className="overflow-x-auto rounded-2xl bg-white p-4 shadow">
      <table className="w-full whitespace-nowrap text-left text-sm">
        <thead><tr>{["Order", "Store", "Date", "Total", "Payment", "Status", ""].map((h) => <th key={h} className="p-2">{h}</th>)}</tr></thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id} className="border-t">
              <td className="p-2">{o.orderNumber}</td>
              <td className="p-2">{o.store?.name}</td>
              <td className="p-2">{new Date(o.createdAt).toLocaleDateString()}</td>
              <td className="p-2">৳{o.total}</td>
              <td className="p-2">{o.paymentStatus}</td>
              <td className="p-2">{o.status}</td>
              <td className="p-2">
                {o.status === "pending" && o.paymentMethod === "cod" && (
                  <button onClick={() => cancel(o._id)} className="font-bold text-red-600">Cancel</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}