
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";

import AllActivities from "@/components/kegiatan/AllActivities";

export const metadata: Metadata = {
  title: "Semua Kegiatan dan Program | Puskesmas",
  description:
    "Lihat seluruh daftar kegiatan dan program kesehatan Puskesmas.",
  alternates: {
    canonical: "/kegiatan/semua",
  },
};

export default function AllActivitiesPage() {
  return (
    <main className="min-h-screen bg-surface pb-16">
      <section className="bg-primary-dark text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Link
            href="/kegiatan"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-teal-100 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Kembali ke Kalender
          </Link>

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/15 p-3">
              <CalendarDays size={25} />
            </div>

            <div>
              <h1 className="text-3xl font-bold sm:text-4xl">
                Semua Kegiatan
              </h1>
              <p className="mt-2 text-sm text-teal-50 sm:text-base">
                Daftar seluruh program dan kegiatan kesehatan
                Puskesmas.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <AllActivities />
      </div>
    </main>
  );
}
