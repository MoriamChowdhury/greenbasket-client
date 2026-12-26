
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="GreenBasket Home"
      className="group inline-flex items-center gap-2.5"
    >
      <svg
        viewBox="0 0 100 100"
        className="h-12 w-12 shrink-0 transition-transform duration-300 group-hover:scale-105"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer G */}
        <path
          d="M76 22C66 13 55 9 43 11C21 13 8 30 8 51C8 74 24 90 46 90C62 90 74 81 78 67V51H53"
          stroke="#315C42"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Inner B */}
        <path
          d="M35 29V73M36 30H51C65 30 65 49 51 49H36M36 49H53C69 49 68 72 52 72H36"
          stroke="#78936B"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Integrated shopping cart */}
        <path
          d="M78 67L91 67L87 81H77"
          stroke="#D99A55"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Wheels */}
        <circle cx="79" cy="87" r="2.5" fill="#D99A55" />
        <circle cx="88" cy="87" r="2.5" fill="#D99A55" />
      </svg>

      {/* Brand Name */}
      <span className="text-[25px] font-extrabold tracking-tight">
        <span className="text-[#315C42]">Green</span>
        <span className="text-[#78936B]">Basket</span>
      </span>
    </Link>
  );
}