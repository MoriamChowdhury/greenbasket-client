"use client";
import Skeleton from "@/components/Skeleton";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

type Manager = { _id: string; name: string; email: string; isActive?: boolean };

export default function ManagersPage() {
  const [list, setList] = useState<Manager[] | null>(null);
  const load = useCallback(
    () => fetch("/api/admin/managers").then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setList).catch(() => { setList([]); toast.error("Could not load managers"); }),
    [],
  );
  useEffect(() => { load(); }, [load]);

  async function toggle(m: Manager) {
    const res = await fetch(`/api/admin/managers/${m._id}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: m.isActive === false }),
    });
    if (res.ok) toast.success("Manager updated");
    else toast.error("Update failed");
    load();
  }

  if (!list) return <Skeleton />;

  return (
    <div className="space-y-3">
      {list.map((m) => (
        <div key={m._id} className="flex flex-wrap justify-between gap-3 rounded-2xl bg-white p-4 shadow">
          <p><b>{m.name}</b> · {m.email}</p>
          <button onClick={() => toggle(m)} className={`font-bold ${m.isActive === false ? "text-green-700" : "text-red-600"}`}>
            {m.isActive === false ? "Activate" : "Deactivate"}
          </button>
        </div>
      ))}
    </div>
  );
}