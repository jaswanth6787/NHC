import { NavLink, useLocation } from "react-router-dom";
import logo from "@/assets/logo-nhc.jpg";
import { User } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { to: "/products", label: "SHOP NOW", matchPaths: ["/", "/products"] },
  { to: "/about", label: "ABOUT", matchPaths: ["/about"] },
  { to: "/contact-us", label: "CONTACT US", matchPaths: ["/contact-us"] },
];

export function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="w-full absolute top-0 z-50">
      <div className="container mx-auto px-4 py-5 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <a href="/" className="rounded-full p-1 ring-2 ring-white/40 shadow-soft hover:ring-wellness-green/30 transition-smooth">
            <img
              src={logo}
              alt="NHC Natural Health Care Services"
              className="h-14 w-14 md:h-20 md:w-20 object-contain rounded-full"
            />
          </a>
        </div>

        <div className="flex items-center gap-8 md:gap-12">
          {navLinks.map(({ to, label, matchPaths }) => {
            const isActive = matchPaths.includes(pathname);
            return (
              <NavLink
                key={to}
                to={to}
                className={cn(
                  "text-sm font-semibold uppercase tracking-wide transition-colors",
                  isActive
                    ? "text-[#E91E63] border-b-2 border-[#E91E63] pb-0.5"
                    : "text-[#333333] hover:text-[#E91E63]"
                )}
              >
                {label}
              </NavLink>
            );
          })}
          <a
            href="/profile"
            className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-wellness-green transition-smooth ml-2"
            aria-label="Customer Profile"
          >
            <div className="p-2.5 rounded-full bg-white/90 backdrop-blur-md shadow-soft hover:shadow-card border border-wellness-pink/30 hover:border-wellness-green/40 transition-smooth">
              <User className="h-5 w-5 text-wellness-green" />
            </div>
          </a>
        </div>
      </div>
    </nav>
  );
}
