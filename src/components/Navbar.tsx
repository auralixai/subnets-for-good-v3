"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Belief", href: "#belief" },
  { label: "How We Work", href: "#how-we-work" },
  { label: "Initiatives", href: "#initiatives" },
  { label: "Why Us", href: "#why-us" },
  { label: "Who We Are", href: "#who-we-are" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-3 left-3 right-3 z-50">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto max-w-[92rem] rounded-3xl transition-all duration-300 ${
          scrolled || menuOpen
            ? "bg-[#06090f]/82 border border-white/12 shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
            : "bg-[#06090f]/52 border border-white/8"
        } backdrop-blur-md`}
      >
        <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-12">
          <a
            href="#top"
            className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22c55e] rounded-sm"
            aria-label="Subnets for Good — Home"
          >
            <img
              src="/logo.png"
              alt="Subnets for Good"
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </a>

          <ul className="hidden md:flex items-center gap-2 lg:gap-5">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-mono text-[12px] uppercase tracking-[0.09em] text-[#f1f2f3]/85 px-2.5 py-1.5 rounded-[3px] transition-colors duration-150 hover:bg-[#f1f2f3] hover:text-[#05070a] focus-visible:bg-[#f1f2f3] focus-visible:text-[#05070a] focus-visible:outline-none"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#f1f2f3] hover:bg-white/10 transition-colors"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {menuOpen && (
          <div
            id="mobile-nav"
            className="md:hidden border-t border-white/10 px-6 py-5"
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block font-mono text-xs uppercase tracking-[0.12em] text-[#f1f2f3]/90 py-2.5 px-3 rounded-[3px] hover:bg-[#f1f2f3] hover:text-[#05070a] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
