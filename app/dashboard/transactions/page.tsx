"use client";
import { useEffect, useState } from "react";

type Row = { _id: string; transactionId: string; orderNumber: string; customer?: string; amount: number; status: string };

export default function TransactionsPage() {
  const [status, setStatus] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  useEffect(() => {
    fetch(`/api/admin/transactions?status=${status}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setRows).catch(() => setRows([]));
  }, [status]);

  return (
    <div className="space-y-4">
      <select aria-label="Payment status" value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg border bg-white p-2">
        <option value="">All</option><option value="paid">Paid</option><option value="unpaid">Unpaid</option>
      </select>
      {rows.length === 0 ? <p>No payment transactions available.</p> : (
        <div className="overflow-x-auto rounded-2xl bg-white p-4 shadow">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead><tr>{["Transaction", "Order", "Customer", "Amount", "Status"].map((h) => <th key={h} className="p-2">{h}</th>)}</tr></thead>
            <tbody>
              {rows.map((t) => (
                <tr key={t._id} className="border-t">
                  <td className="p-2">{t.transactionId}</td><td className="p-2">{t.orderNumber}</td>
                  <td className="p-2">{t.customer}</td><td className="p-2">৳{t.amount}</td><td className="p-2">{t.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}