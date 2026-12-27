"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Bot, Send, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";

type Message = { role: "user" | "model"; text: string; products?: { _id: string; name: string }[] };

export default function AiAssistant() {
  const { data: session } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  if (session?.user.role !== "customer") return null;

  async function send(e: FormEvent) {
    e.preventDefault();
    if (!text.trim() || loading) return;
    const next: Message[] = [...messages, { role: "user", text }];
    setMessages(next);
    setText("");
    setLoading(true);
    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      setMessages([...next, { role: "model", text: res.ok ? data.reply : data.message, products: data.products }]);
    } catch {
      setMessages([...next, { role: "model", text: "Something went wrong." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 text-[#263C2D]">
      {open && (
        <div className="mb-3 flex h-[28rem] w-[calc(100vw-2.5rem)] max-w-sm flex-col rounded-2xl border bg-white shadow-2xl">
          <p className="rounded-t-2xl bg-[#315C42] p-3 font-bold text-white">Grocery Assistant</p>
          <div className="flex-1 space-y-3 overflow-y-auto p-3 text-sm">
            {messages.length === 0 && <p>Ask about meals, weekly lists or products.</p>}
            {messages.map((m, i) => (
              <div key={i} className={`w-fit max-w-[85%] whitespace-pre-wrap rounded-xl p-3 ${m.role === "user" ? "ml-auto bg-[#E9EFE4]" : "bg-[#F8F8F2]"}`}>
                {m.text}
                {m.products?.map((p) => (
                  <Link key={p._id} href={`/shop/${p._id}`} className="mt-1 block font-bold text-[#315C42] underline">{p.name}</Link>
                ))}
              </div>
            ))}
            {loading && <p className="animate-pulse">Thinking...</p>}
          </div>
          <form onSubmit={send} className="flex gap-2 border-t p-3">
            <input value={text} onChange={(e) => setText(e.target.value)} maxLength={500} placeholder="Type a question" aria-label="Question" className="min-w-0 flex-1 rounded-lg border px-3 py-2" />
            <button aria-label="Send" disabled={loading} className="rounded-lg bg-[#315C42] px-3 text-white disabled:opacity-60"><Send size={18} /></button>
          </form>
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-label="AI assistant" className="ml-auto grid h-14 w-14 place-items-center rounded-full bg-[#315C42] text-white shadow-xl">
        {open ? <X /> : <Bot />}
      </button>
    </div>
  );
}