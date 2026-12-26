"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import GlobalSearch from "@/components/GlobalSearch";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/students", label: "For Students" },
  { href: "/research-studio", label: "Research Studio" },
  { href: "/teachers", label: "For Teachers" },
  { href: "/science-journal", label: "Science Journal" },
  { href: "/premium", label: "Premium" },
  { href: "/about", label: "About Monika" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md border-b transition-colors"
      style={{
        background: "rgba(253, 248, 243, 0.92)",
        borderColor: "#E8D5C8",
      }}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand logo / monogram */}
        <Link
          href="/"
          className="flex items-center gap-3 group shrink-0"
          style={{ textDecoration: "none" }}
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold tracking-tight transition-transform group-hover:scale-105"
            style={{ background: "#C1604A" }}
          >
            MM
          </div>
          <div className="flex flex-col">
            <span
              className="text-sm font-semibold leading-none"
              style={{ color: "#2C1810" }}
            >
              Monika Mehta
            </span>
            <span
              className="text-[10.5px] leading-none mt-1 tracking-wide"
              style={{ color: "#7A5C52" }}
            >
              IB Science Learning Hub
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap"
                style={{
                  color: active ? "#C1604A" : "#7A5C52",
                  background: active ? "#FAEAE4" : "transparent",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <GlobalSearch />

          {/* Mobile menu toggle */}
          <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer"
          style={{
            borderColor: "#E8D5C8",
            color: "#2C1810",
            background: "#FFFFFF",
          }}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          className="lg:hidden border-t px-5 py-4 space-y-1"
          aria-label="Mobile navigation"
          style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors"
                style={{
                  color: active ? "#C1604A" : "#2C1810",
                  background: active ? "#FAEAE4" : "transparent",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
