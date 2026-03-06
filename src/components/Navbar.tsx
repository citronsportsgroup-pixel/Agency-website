"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Players",
    href: "/players",
    children: [
      { label: "All Players", href: "/players" },
      { label: "Elite Players", href: "/players?filter=elite" },
      { label: "Young Talents", href: "/players?filter=young" },
      { label: "Goalkeepers", href: "/players?filter=goalkeeper" },
      { label: "Defenders", href: "/players?filter=defender" },
      { label: "Midfielders", href: "/players?filter=midfielder" },
      { label: "Forwards", href: "/players?filter=forward" },
    ],
  },
  { label: "Services", href: "/services" },
  { label: "Clubs & Scouts", href: "/clubs-scouts" },
  { label: "Academy", href: "/academy" },
  { label: "News", href: "/news" },
  { label: "Success Stories", href: "/success-stories" },
  { label: "Partners", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <nav className="bg-primary text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-9 h-9 bg-accent rounded-full flex items-center justify-center font-bold text-primary text-sm">
              CS
            </div>
            <span className="text-lg font-bold tracking-tight hidden sm:block">
              Citron Sports Management Group
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className="flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md hover:bg-primary-light transition-colors"
                  >
                    {link.label}
                    <ChevronDown size={14} />
                  </Link>
                  {openDropdown === link.label && (
                    <div className="absolute top-full left-0 mt-0 w-48 bg-white text-gray-800 rounded-lg shadow-xl py-2 z-50">
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-4 py-2 text-sm hover:bg-gray-100 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium rounded-md hover:bg-primary-light transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          <button
            className="lg:hidden p-2 rounded-md hover:bg-primary-light transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-primary-dark border-t border-primary-light">
          <div className="max-h-[80vh] overflow-y-auto px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <div key={link.label}>
                <Link
                  href={link.href}
                  className="block px-3 py-2 text-sm font-medium rounded-md hover:bg-primary-light transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
                {link.children && (
                  <div className="pl-4 space-y-1">
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block px-3 py-1.5 text-xs text-gray-300 hover:text-white hover:bg-primary-light rounded-md transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
