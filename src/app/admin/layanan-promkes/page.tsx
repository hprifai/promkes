
import Link from "next/link";
import type { Metadata } from "next";
import {
  ClipboardList,
  Newspaper,
  Stethoscope,
  FlaskConical,
  ChartNoAxesCombined,
  ChartPie,
  ArrowUpRight,
} from "lucide-react";

import { prisma } from "@/lib/prisma";
import { requireDashboardUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Dashboard | Promosi Kesehatan Puskesmas",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayananPromkesPage() {
  const user = await requireDashboardUser();
  const isAdmin = user.role === "admin";

  // Mengambil statistik aktual dari database.
  const [totalServices, totalExaminations] = await Promise.all([
    prisma.puskesmasService.count({
      where: {
        isActive: true,
        deletedAt: null,
      },
    }),

    prisma.laboratoryExamination.count({
      where: {
        isActive: true,
        deletedAt: null,
      },
    }),
  ]);

  // Menu yang tersedia berdasarkan hak akses.
  const cards = [
    {
      title: "Layanan Puskesmas",
      description: "Kelola informasi layanan Puskesmas.",
      href: "/admin/layanan-promkes/layanan",
      icon: Stethoscope,
      adminOnly: true,
    },
    {
      title: "Pemeriksaan Laboratorium",
      description: "Kelola informasi pemeriksaan laboratorium.",
      href: "/admin/layanan-promkes/laboratorium",
      icon: FlaskConical,
      adminOnly: true,
    },
    {
      title: "Artikel Edukasi",
      description: "Kelola publikasi edukasi kesehatan.",
      href: "/admin/layanan-promkes/artikel",
      icon: Newspaper,
      adminOnly: true,
    },
    {
      title: "Program dan Kegiatan",
      description: "Kelola program dan pelaksanaan kegiatan.",
      href: "/admin/layanan-promkes/program-kegiatan",
      icon: ClipboardList,
      adminOnly: true,
    },
    {
      title: "Laporan Kegiatan",
      description: "Lihat laporan pelaksanaan kegiatan.",
      href: "/admin/layanan-promkes/laporan/kegiatan",
      icon: ClipboardList,
      adminOnly: false,
    },
    {
      title: "Rekapitulasi Program",
      description: "Lihat pencapaian dan realisasi program.",
      href: "/admin/layanan-promkes/laporan/program",
      icon: ChartNoAxesCombined,
      adminOnly: false,
    },
    {
      title: "Statistik Publikasi",
      description: "Lihat statistik artikel dan publikasi.",
      href: "/admin/layanan-promkes/laporan/publikasi",
      icon: ChartPie,
      adminOnly: false,
    },
  ];

  const visibleCards = cards.filter(
    (card) => !card.adminOnly || isAdmin
  );

  // Statistik yang benar-benar tersedia.
  const statistics = [
    {
      title: "Layanan Aktif",
      value: totalServices,
      icon: Stethoscope,
      description: "Layanan Puskesmas",
    },
    {
      title: "Pemeriksaan Laboratorium",
      value: totalExaminations,
      icon: FlaskConical,
      description: "Jenis pemeriksaan aktif",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Sambutan Dashboard */}
      <section>
        <p className="text-sm font-semibold text-primary">
          PANEL {isAdmin ? "ADMINISTRATOR" : "KEPALA PUSKESMAS"}
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-text sm:text-3xl">
          Selamat Datang di Dashboard
        </h1>

        <p className="mt-2 text-sm leading-6 text-text-muted">
          Pusat informasi dan pemantauan kegiatan Promosi Kesehatan
          Puskesmas.
        </p>
      </section>

      {/* Statistik Database */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-text">
            Ringkasan Data
          </h2>
          <p className="mt-1 text-sm text-text-muted">
            Informasi data layanan dan pemeriksaan laboratorium aktif.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statistics.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-white p-5 shadow-card"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-xl bg-secondary p-3 text-primary">
                    <Icon size={22} />
                  </div>
                </div>

                <p className="mt-4 text-3xl font-bold text-text">
                  {item.value}
                </p>

                <p className="mt-1 font-medium text-text">
                  {item.title}
                </p>

                <p className="mt-1 text-xs text-text-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Akses Menu */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-text">
            {isAdmin ? "Manajemen dan Laporan" : "Menu Laporan"}
          </h2>

          <p className="mt-1 text-sm text-text-muted">
            {isAdmin
              ? "Pilih modul untuk mengelola data dan melihat laporan."
              : "Pilih laporan untuk melihat informasi dan perkembangan kegiatan Puskesmas."}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleCards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                key={card.title}
                href={card.href}
                className="group flex items-start gap-4 rounded-2xl border border-border bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-primary hover:shadow-lg"
              >
                <div className="rounded-xl bg-secondary p-3 text-primary">
                  <Icon size={23} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-text">
                    {card.title}
                  </h3>

                  <p className="mt-1 text-sm leading-5 text-text-muted">
                    {card.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-text-muted transition group-hover:text-primary"
                />
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
