
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  HeartPulse,
  PhoneCall,
  ChevronRight,
} from "lucide-react";

const navigation = [
  { label: "Beranda", href: "/" },
  { label: "Edukasi Kesehatan", href: "/edukasi" },
  { label: "Program & Kegiatan", href: "/kegiatan" },
  { label: "Layanan Puskesmas", href: "/layanan-puskesmas" },
  { label: "Kontak Darurat", href: "#kontak-darurat" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Navigasi utama"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          onClick={() => setIsOpen(false)}
          aria-label="Promkes Puskesmas - Beranda"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
            <HeartPulse size={28} strokeWidth={2.2} />
          </div>
          {/* <Image src="/logo.png" alt="Logo" width={120} height={40} /> */}

          <div className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-primary-dark">
              PROMKES
            </span>
            <span className="block text-xs font-semibold tracking-wide text-text-muted">
              PUSKESMAS
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-gray-700 transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Emergency Contact Desktop */}
        <Link
          href="#kontak-darurat"
          className="hidden items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-dark lg:flex"
        >
          <PhoneCall size={17} />
          Hubungi Kami
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-200 text-primary-dark transition-colors hover:bg-secondary lg:hidden"
          aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-gray-100 bg-white px-4 py-4 shadow-lg lg:hidden sm:px-6"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex min-h-12 items-center justify-between rounded-lg px-4 py-3 text-base font-semibold text-gray-700 transition-colors hover:bg-secondary hover:text-primary-dark"
              >
                {item.label}
                <ChevronRight size={18} />
              </Link>
            ))}

            <Link
              href="#kontak-darurat"
              onClick={() => setIsOpen(false)}
              className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-bold text-white transition-colors hover:bg-primary-dark"
            >
              <PhoneCall size={18} />
              Hubungi Puskesmas
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
