"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Download } from "lucide-react";

const NAV = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname?.startsWith(href));

  return (
    <header
      // Dark translucent bar; blur keeps the animated background visible but subtle
      className="sticky top-0 z-50 bg-[#0b0f1a]/90 backdrop-blur border-b border-white/10"
    >
      <nav className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-8 w-8 overflow-hidden rounded-full ring-1 ring-white/20">
              <Image
                src="/images/headshots/bhaskarp.jpg"
                alt="Bhaskar Reddy"
                fill
                sizes="32px"
                className="object-cover"
                priority
              />
            </div>
            <span className="font-extrabold bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent group-hover:opacity-90">
              Bhaskar Reddy
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-white after:transition-all after:duration-200 ${
                  isActive(item.href)
                    ? "text-white after:w-full"
                    : "text-gray-300 hover:text-white after:w-0 hover:after:w-full"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="/Bhaskar-Reddy.pdf"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-3 py-2 text-sm font-medium text-gray-100 hover:bg-white/10 transition-colors"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
            <Link
              href="/contact"
              className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-100 hover:bg-white/10"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden animate-[slideDown_160ms_ease-out]">
            <div className="flex flex-col gap-1 py-2">
              {NAV.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`rounded-md px-3 py-2 text-sm ${
                    isActive(item.href)
                      ? "bg-white/10 text-white"
                      : "text-gray-200 hover:bg-white/10"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              <div className="mt-2 flex items-center gap-2 px-3 pb-3">
                <a
                  href="/Bhaskar-Reddy.pdf"
                  target="_blank"
                  rel="noopener"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-3 py-2 text-sm font-medium text-gray-100 hover:bg-white/10 transition-colors"
                  onClick={() => setOpen(false)}
                >
                  <Download className="h-4 w-4" />
                  Resume
                </a>
                <Link
                  href="/contact"
                  className="flex-1 rounded-md bg-blue-600 px-3 py-2 text-center text-sm font-medium text-white hover:bg-blue-700 transition-colors"
                  onClick={() => setOpen(false)}
                >
                  Contact
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* subtle reveal animation for mobile */}
      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </header>
  );
}
