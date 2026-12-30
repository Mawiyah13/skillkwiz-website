"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* SkillKwiz SVG Logo (icon + wordmark + tagline on light background) */}
        <Link
          href="/"
          className="flex items-center flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d] rounded"
          aria-label="SkillKwiz — How much do you know?"
          onClick={() => setIsMenuOpen(false)}
        >
          <img
            src="/images/skillkwiz-logo.svg"
            alt="SkillKwiz - How much do you know?"
            className="h-12 sm:h-14 md:h-[60px] w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-1 lg:gap-2"
          aria-label="Main navigation"
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative group px-3 lg:px-4 py-2 text-sm lg:text-base font-medium rounded-md transition-colors ${
                  isActive
                    ? "text-[#f73c5c] font-semibold"
                    : "text-[#1f2937] hover:text-[#00418d]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute left-3 right-3 bottom-0.5 h-0.5 bg-[#00418d] transition-transform duration-200 origin-left ${
                    isActive
                      ? "bg-[#f73c5c] scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md text-[#1f2937] hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <nav
          className="md:hidden bg-white border-b border-gray-200 shadow-lg px-4 py-3 flex flex-col gap-1"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`px-4 py-3 rounded-md text-base font-medium transition-colors ${
                  isActive
                    ? "bg-[#fdf2f4] text-[#f73c5c] font-semibold"
                    : "text-[#1f2937] hover:bg-gray-50 hover:text-[#00418d]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
