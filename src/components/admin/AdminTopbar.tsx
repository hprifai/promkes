
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChevronRight } from "lucide-react";

type Props = {
  email: string;
  role: string;
};

const breadcrumbLabels: Record<string, string> = {
  layanan: "Layanan Puskesmas",
  laboratorium: "Pemeriksaan Laboratorium",
  artikel: "Artikel Edukasi",
  "program-kegiatan": "Program dan Kegiatan",
  laporan: "Laporan",
  kegiatan: "Laporan Kegiatan",
  program: "Rekapitulasi Program",
  publikasi: "Statistik Publikasi",
  pengaturan: "Pengaturan",
  profil: "Profil Puskesmas",
  website: "Pengaturan Website",
};

export default function AdminTopbar({ email, role }: Props) {
  const pathname = usePathname();

  const segments = pathname
    .split("/")
    .filter(Boolean)
    .slice(2);

  const currentLabel =
    segments.length === 0
      ? "Dashboard"
      : breadcrumbLabels[segments[segments.length - 1]] ??
        segments[segments.length - 1]
          .replaceAll("-", " ")
          .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-white px-5 shadow-sm sm:px-6">
      <div className="min-w-0">
        <div className="flex items-center gap-2 text-sm">
          <Link
            href="/admin/layanan-promkes"
            className="shrink-0 text-text-muted transition hover:text-primary"
          >
            Dashboard
          </Link>

          {segments.length > 0 && (
            <>
              <ChevronRight size={15} className="shrink-0 text-text-muted" />
              <span className="truncate font-semibold text-text">
                {currentLabel}
              </span>
            </>
          )}

          {segments.length === 0 && (
            <span className="font-semibold text-text">/ Ringkasan</span>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3 sm:gap-5">
        <div
          className="relative flex h-9 w-9 items-center justify-center rounded-full bg-surface text-text-muted"
          title="Notifikasi"
          aria-label="Notifikasi"
        >
          <Bell size={19} />
        </div>

        <div className="h-8 w-px bg-border" />

        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-sm font-bold uppercase text-primary">
            {email.charAt(0)}
          </div>

          <div className="hidden min-w-0 sm:block">
            <p className="max-w-44 truncate text-sm font-semibold text-text">
              {email}
            </p>
            <p className="text-xs capitalize text-text-muted">
              {role.replaceAll("_", " ")}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
