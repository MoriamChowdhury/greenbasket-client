import Link from "next/link";

const text: Record<string, string> = {
  success: "Payment successful. Your order is placed.",
  fail: "Payment failed.",
  cancel: "Payment cancelled.",
};

export default async function PaymentResult({ params }: { params: Promise<{ status: string }> }) {
  const { status } = await params;
  return (
    <main className="grid min-h-screen place-items-center bg-[#F5F3E9] px-4 text-center">
      <div>
        <h1 className="mb-4 text-2xl font-extrabold text-[#315C42]">{text[status] ?? "Unknown status"}</h1>
        <Link href={status === "success" ? "/shop" : "/cart"} className="font-bold text-[#315C42]">
          {status === "success" ? "Continue shopping" : "Back to cart"}
        </Link>
      </div>
    </main>
  );
}