import { Link } from "@tanstack/react-router";
import { useState } from "react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

type SiteNavProps = {
  name: string;
  logoUrl: string;
};

export function SiteNav({ name, logoUrl }: SiteNavProps) {
  const [open, setOpen] = useState(false);

  const handleNavClick = () => {
    setOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none transition-all">
      <div className="mx-auto w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] max-w-7xl backdrop-blur-xl bg-[#120d0f]/80 border border-orange-500/25 shadow-[0_10px_30px_rgba(0,0,0,0.55)] rounded-full px-5 sm:px-8 py-2 sm:py-2.5 flex items-center justify-between gap-6 pointer-events-auto">
        {/* Brand Logo & Name */}
        <Link
          to="/"
          onClick={handleNavClick}
          className="flex items-center gap-3 group shrink-0"
        >
          {logoUrl ? (
            <img
              src="/logo-gold.png"
              alt={name}
              className="h-10 sm:h-12 w-auto object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-200"
            />
          ) : (
            <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-cream">
              {name}
            </span>
          )}
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-cream/90">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={handleNavClick}
              className="relative py-1 hover:text-mustard transition-colors [&.active]:text-mustard font-medium [&.active]:after:scale-x-100 after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[2px] after:bg-mustard after:rounded-full after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100"
              activeProps={{ className: "active" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={handleNavClick}
            className="rounded-full bg-mustard text-ink font-semibold px-4 sm:px-5 py-2 text-xs sm:text-sm hover:bg-coral hover:text-cream transition-all duration-200 shadow-[0_0_18px_rgba(255,107,0,0.35)] hover:-translate-y-0.5"
          >
            Book a table
          </Link>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 border border-cream/20 text-cream hover:bg-cream/20 transition-colors"
          aria-label="Toggle menu"
          onClick={() => setOpen((s) => !s)}
        >
          <span className="block w-5 h-0.5 bg-cream relative before:content-[''] before:absolute before:-top-1.5 before:left-0 before:right-0 before:h-0.5 before:bg-cream after:content-[''] after:absolute after:top-1.5 after:left-0 after:right-0 after:h-0.5 after:bg-cream transition-all" />
        </button>
      </div>

      {/* Floating Mobile Dropdown */}
      {open && (
        <div className="md:hidden mt-2 mx-auto w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] max-w-[96rem] rounded-3xl border border-orange-500/25 bg-[#120d0f]/95 backdrop-blur-2xl shadow-2xl p-4 pointer-events-auto animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={handleNavClick}
                className="px-4 py-3 rounded-full text-base font-medium text-cream hover:bg-cream/10 [&.active]:bg-cream/10 [&.active]:text-mustard transition-colors"
                activeProps={{ className: "active" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={handleNavClick}
              className="mt-2 rounded-full bg-mustard text-ink font-semibold text-center py-3 text-base hover:bg-coral hover:text-cream transition-colors shadow"
            >
              Book a table
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}