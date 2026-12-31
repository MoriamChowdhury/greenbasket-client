import Link from "next/link";
import { FaFacebookF, FaGithub, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const socials = [
  { Icon: FaFacebookF, label: "Facebook", href: "https://facebook.com" },
  { Icon: FaXTwitter, label: "X", href: "https://x.com" },
  { Icon: FaInstagram, label: "Instagram", href: "https://instagram.com" },
  { Icon: FaGithub, label: "GitHub", href: "https://github.com" },
];
const heading = "mb-4 text-lg font-semibold text-[#D99A55]";

export default function Footer() {
  return (
    <footer className="bg-[#263F30] text-[#D5DED2]">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-2xl font-extrabold text-white">Green<span className="text-[#A8BE98]">Basket</span></p>
          <p className="mt-4 text-sm leading-7">Fresh groceries from local stores, delivered to your door.</p>
          <div className="mt-5 flex gap-4">
            {socials.map(({ Icon, label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="hover:text-[#D99A55]">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className={heading}>Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/shop">Shop</Link></li>
            <li><Link href="/cart">My Cart</Link></li>
            <li><Link href="/dashboard">Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <h3 className={heading}>We Offer</h3>
          <ul className="space-y-3 text-sm">
            <li>Cash on Delivery</li>
            <li>Online payment with SSLCommerz</li>
            <li>AI grocery assistant</li>
          </ul>
        </div>
        <div>
          <h3 className={heading}>Get in Touch</h3>
          <p className="text-sm">Chattogram, Bangladesh</p>
        </div>
      </div>
      <p className="border-t border-[#506653] py-5 text-center text-sm">© {new Date().getFullYear()} GreenBasket. All rights reserved.</p>
    </footer>
  );
}