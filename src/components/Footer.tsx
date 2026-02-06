import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";

const usefulLinks = [
  { to: "/products", label: "All products" },
  { to: "/contact-us", label: "Contact" },
  { to: "/about", label: "about" },
];

const policyLinks = [
  { to: "/privacy-policy", label: "Privacy Policy" },
  { to: "/terms-and-conditions", label: "Terms of Service" },
  { to: "/shipping-policy", label: "Shipping Policy" },
  { to: "/refund-cancellation-policy", label: "Refund Policy" },
];

export function Footer() {
  return (
    <footer className="w-full mt-auto bg-background text-foreground border-t border-border">
      <div className="container mx-auto px-4 py-12 md:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 md:gap-12">
          {/* Column 1: Help Customers */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] mb-5 text-muted-foreground">
              Help Customers
            </h3>
            <p className="font-heading text-2xl md:text-3xl font-semibold tracking-tight mb-1 text-foreground">
              <span className="text-wellness-green">NHC</span> Service
            </p>
            <p className="text-muted-foreground text-sm mb-4 tracking-wide">
              Natural Health Care
            </p>
            <a
              href="tel:+919347122416"
              className="flex items-center gap-2 text-muted-foreground hover:text-wellness-green mt-3 text-sm transition-colors tracking-wide"
            >
              <Phone className="w-4 h-4 flex-shrink-0" />
              +919347122416
            </a>
            <a
              href="mailto:nhcservice27@gmail.com"
              className="flex items-center gap-2 text-muted-foreground hover:text-wellness-green mt-2 text-sm transition-colors tracking-wide"
            >
              <Mail className="w-4 h-4 flex-shrink-0" />
              nhcservice27@gmail.com
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border-2 border-wellness-green/40 mt-4 hover:bg-wellness-green/10 text-wellness-green transition-colors"
              aria-label="Instagram"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.358-.2 6.78-2.618 6.98-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.2-4.358-2.618-6.78-6.98-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>

          {/* Column 2: Useful Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] mb-5 text-muted-foreground">
              Useful Links
            </h3>
            <ul className="space-y-2.5">
              {usefulLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-muted-foreground hover:text-wellness-green text-sm transition-colors tracking-wide"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: policy's */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] mb-5 text-muted-foreground">
              policy's
            </h3>
            <ul className="space-y-2.5">
              {policyLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-muted-foreground hover:text-wellness-green text-sm transition-colors tracking-wide"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
