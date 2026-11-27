
import type { Metadata } from "next";
import {
  CalendarDays,
  HeartPulse,
  MapPin,
} from "lucide-react";

import ActivityCalendar from "@/components/kegiatan/ActivityCalendar";

export const metadata: Metadata = {
  title: "Kegiatan dan Jadwal Posyandu",
  description:
    "Temukan jadwal Posyandu, penyuluhan, pemeriksaan kesehatan, dan kegiatan promosi kesehatan Puskesmas.",
  alternates: {
    canonical: "/kegiatan",
  },
  openGraph: {
    title: "Kegiatan dan Jadwal Posyandu",
    description:
      "Informasi jadwal kegiatan dan pelayanan kesehatan masyarakat.",
    type: "website",
  },
};

export default function KegiatanPage() {
  return (
    <main className="min-h-screen bg-surface pb-20">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary-dark py-16 sm:py-20">
        <div className="absolute -right-20 -top-24 size-72 rounded-full bg-primary opacity-30 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 size-80 rounded-full bg-teal-400 opacity-10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">

            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-teal-100">
              <HeartPulse size={16} />
              Informasi Kegiatan Kesehatan
            </span>

            <h1 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              Jadwal Kegiatan dan
              <span className="block text-teal-300">
                Pelayanan Kesehatan
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-teal-50/80 sm:text-base">
              Temukan informasi jadwal Posyandu, penyuluhan,
              pemeriksaan kesehatan, dan berbagai kegiatan
              promosi kesehatan di wilayah kerja Puskesmas.
            </p>

            <div className="mt-7 flex flex-wrap gap-4 text-sm text-teal-50/90">
              <span className="flex items-center gap-2">
                <CalendarDays size={17} />
                Kalender kegiatan bulanan
              </span>

              <span className="flex items-center gap-2">
                <MapPin size={17} />
                Wilayah kerja Puskesmas
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">

        {/* Introduction */}
        <div className="mb-8 max-w-3xl">
          <h2 className="text-2xl font-bold text-primary-dark">
            Kalender dan Jadwal Kegiatan
          </h2>

          <p className="mt-3 text-sm leading-7 text-text-muted sm:text-base">
            Gunakan kalender di bawah ini untuk melihat jadwal
            kegiatan. Pilih tanggal yang memiliki tanda titik
            untuk mengetahui informasi kegiatan secara lengkap.
          </p>
        </div>

        {/* Interactive Calendar */}
        <ActivityCalendar />

      </section>
    </main>
  );
}
