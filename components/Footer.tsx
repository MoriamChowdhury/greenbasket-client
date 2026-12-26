
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#263F30] text-[#F8F7EF]">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <h2 className="text-2xl font-extrabold tracking-tight">
                <span className="text-[#F8F7EF]">Green</span>
                <span className="text-[#A8BE98]">Basket</span>
              </h2>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-[#D5DED2]">
              Fresh choices, healthy living. Shop your everyday groceries
              with quality and convenience at GreenBasket.
            </p>

            <div className="mt-5 flex gap-4">
              <a
                href="#"
                aria-label="Facebook"
                className="text-[#D5DED2] transition hover:text-[#D99A55]"
              >
                <FaFacebookF size={18} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="text-[#D5DED2] transition hover:text-[#D99A55]"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="#"
                aria-label="GitHub"
                className="text-[#D5DED2] transition hover:text-[#D99A55]"
              >
                <FaGithub size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-[#D99A55]">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm text-[#D5DED2]">
              <li><Link href="/" className="transition hover:text-white">Home</Link></li>
              <li><Link href="/shop" className="transition hover:text-white">Shop</Link></li>
              <li><Link href="/about" className="transition hover:text-white">About Us</Link></li>
              <li><Link href="/contact" className="transition hover:text-white">Contact</Link></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-[#D99A55]">
              Customer Support
            </h3>
            <ul className="space-y-3 text-sm text-[#D5DED2]">
              <li><Link href="/faq" className="transition hover:text-white">FAQs</Link></li>
              <li><Link href="/shipping" className="transition hover:text-white">Shipping Policy</Link></li>
              <li><Link href="/returns" className="transition hover:text-white">Return Policy</Link></li>
              <li><Link href="/privacy" className="transition hover:text-white">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-[#D99A55]">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm text-[#D5DED2]">
              <li>Chattogram, Bangladesh</li>
              <li>
                <a href="mailto:greenbasket@example.com" className="transition hover:text-white">
                  greenbasket@example.com
                </a>
              </li>
              <li>Available: 24/7 Online</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-[#506653] pt-6 text-center">
          <p className="text-sm text-[#C4D0C1]">
            © {new Date().getFullYear()} GreenBasket. All rights reserved.
          </p>
          <p className="mt-2 text-xs text-[#A8B9A5]">
            Freshness you can trust, quality you deserve.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
