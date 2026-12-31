"use client";
import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const input = "w-full rounded-xl border bg-white px-4 py-3";

export default function ProfilePage() {
  const { data: session } = authClient.useSession();
  const [saving, setSaving] = useState(false);
  if (!session) return null;

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setSaving(true);
    const { error } = await authClient.updateUser({
      name: String(form.get("name")),
      image: String(form.get("image")),
    });
    setSaving(false);
    if (error) toast.error(error.message || "Update failed");
    else toast.success("Profile updated");
  }

  return (
    <form onSubmit={save} className="max-w-md space-y-4">
      <h1 className="text-2xl font-bold">My Profile</h1>
      <p>{session.user.email}</p>
      <input name="name" defaultValue={session.user.name} required aria-label="Name" className={input} />
      <input name="image" type="url" defaultValue={session.user.image ?? ""} placeholder="Photo URL" aria-label="Photo URL" className={input} />
      <button disabled={saving} className="rounded-xl bg-[#315C42] px-6 py-3 font-bold text-white disabled:opacity-60">
        {saving ? "Saving..." : "Save"}
      </button>
    </form>
  );
}