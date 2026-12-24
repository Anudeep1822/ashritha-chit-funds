
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Examples", href: "/examples" },
  { label: "Questions", href: "/questions" },
  { label: "Branches", href: "/branches" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#10283f]/95 text-white backdrop-blur-xl">
      <div className="container-main flex h-[82px] items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#b68c47]/60 text-lg font-semibold text-[#d9bd7c]">
            A
          </div>

          <div>
            <p className="font-display text-xl leading-tight">
              Ashritha
            </p>
            <p className="mt-1 text-[9px] tracking-[2.5px] text-[#c6ad78]">
              CHIT FUNDS
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] text-white/75 transition-colors hover:text-[#d9bd7c]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/support"
            className="inline-flex items-center gap-2 rounded-full border border-[#b68c47]/70 px-5 py-3 text-xs font-semibold tracking-wide text-[#e2ca91] transition-all hover:bg-[#b68c47] hover:text-[#10283f]"
          >
            Help & Support
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 lg:hidden"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-white/10 bg-[#10283f] px-6 py-5 lg:hidden">
          <div className="container-main flex flex-col">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/10 py-4 text-sm text-white/85"
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/support"
              onClick={() => setMenuOpen(false)}
              className="mt-4 flex items-center justify-between rounded-lg bg-[#b68c47] px-5 py-4 text-sm font-semibold text-[#10283f]"
            >
              Help & Support
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
