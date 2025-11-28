"use client";
import { useState } from "react";

type NavLink = {
  label: string;
  href: string;
};

const links: NavLink[] = [
  { label: "Home", href: "#" },
  { label: "Latest", href: "#latest-news" },
  { label: "Trending", href: "#trending" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-red-700 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="text-lg font-bold tracking-wide cursor-pointer">
          News <span className="font-extrabold">Clone</span>
        </a>

        {/* Desktop menu */}
        <ul className="hidden md:flex items-center gap-6 text-sm font-medium">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="cursor-pointer hover:underline"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile button */}
        <button
          className="md:hidden text-sm border px-3 py-1 rounded"
          onClick={() => setIsOpen(!isOpen)}
        >
          Menu
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {isOpen && (
        <ul className="md:hidden bg-red-800 text-sm py-2 px-4 space-y-2 border-t border-red-600">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="block cursor-pointer hover:underline"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
