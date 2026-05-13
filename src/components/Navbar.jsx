// components/Navbar.jsx

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home",     href: "#hero"        },
  { label: "Features", href: "#features"    },
  { label: "Preview",  href: "#preview"     },
  { label: "Reviews",  href: "#reviews"     },
  { label: "Download", href: "#download"    },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on nav click
  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${scrolled
          ? "py-3 bg-cream/90 backdrop-blur-md border-b border-sage-100 shadow-soft"
          : "py-5 bg-transparent"
        }`}
    >
      <div className="section-wrap flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 group"
          aria-label="Serenity home"
        >
          <span className="w-8 h-8 rounded-xl bg-sage-600 flex items-center justify-center
                           transition-transform duration-300 group-hover:rotate-6">
            {/* Leaf icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                 stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8
                       0 5.5-4.78 10-10 10Z"/>
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
            </svg>
          </span>
          <span className="font-display text-xl font-medium text-sage-800 tracking-tight">
            Serenity
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm text-sage-600 hover:text-sage-900
                         transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-sage-500
                               transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-3">
          <a
            href="#download"
            className="hidden md:inline-flex btn-primary text-xs px-5 py-2.5"
          >
            Get the App
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden w-9 h-9 rounded-xl border border-sage-200 bg-white/80
                       flex flex-col items-center justify-center gap-1.5
                       transition-all duration-200 hover:border-sage-400"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className={`w-4 h-px bg-sage-700 transition-all duration-300
              ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`w-4 h-px bg-sage-700 transition-all duration-300
              ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
            <span className={`w-4 h-px bg-sage-700 transition-all duration-300
              ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400
          ${menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <nav className="section-wrap py-4 flex flex-col gap-1" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="font-body text-sm text-sage-700 hover:text-sage-900
                         hover:bg-sage-50 px-3 py-2.5 rounded-xl
                         transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-sage-100 mt-1">
            <a
              href="#download"
              onClick={handleLinkClick}
              className="btn-primary w-full text-center text-sm"
            >
              Get the App — Free
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
