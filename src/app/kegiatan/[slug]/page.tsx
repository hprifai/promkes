
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  MapPin,
  Images,
  Tag,
} from "lucide-react";

import { activities } from "@/data/activities";
import ActivityGallery from "@/components/kegiatan/ActivityGallery";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function getActivity(slug: string) {
  return activities.find((activity) => activity.slug === slug);
}

function formatDate(dateString: string) {
  const [year, month, day] = dateString.split("-").map(Number);

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
}

const statusStyles = {
  "Akan Datang": "bg-sky-50 text-sky-700 border-sky-200",
  Terlaksana: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Dibatalkan: "bg-red-50 text-red-700 border-red-200",
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const activity = getActivity(slug);

  if (!activity) {
    return {
      title: "Kegiatan Tidak Ditemukan",
    };
  }

  return {
    title: `${activity.title} | Kegiatan Puskesmas`,
    description: activity.description,
    alternates: {
      canonical: `/kegiatan/${activity.slug}`,
    },
    openGraph: {
      title: activity.title,
      description: activity.description,
      type: "article",
    },
  };
}

export default async function ActivityDetailPage({
  params,
}: PageProps) {
  const { slug } = await params;
  const activity = getActivity(slug);

  if (!activity) {
    notFound();
  }

  const relatedActivities = activities
    .filter(
      (item) =>
        item.slug !== activity.slug &&
        item.category === activity.category
    )
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-surface pb-16">
      {/* Header */}
      <section className="bg-primary-dark text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

          <div className="max-w-4xl">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                {activity.category}
              </span>

              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                  statusStyles[activity.status]
                }`}
              >
                {activity.status}
              </span>
            </div>

            <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
              {activity.title}
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-teal-50 sm:text-base">
              {activity.description}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
        <article className="lg:col-span-8">
          {/* Activity Information */}
          <section className="rounded-2xl border border-border bg-white p-5 shadow-soft sm:p-7">
            <h2 className="text-lg font-bold text-text">
              Informasi Kegiatan
            </h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-secondary p-3 text-primary">
                  <CalendarDays size={20} />
                </div>
                <div>
                  <p className="text-xs text-text-muted">
                    Tanggal Pelaksanaan
                  </p>
                  <p className="mt-1 font-semibold text-text">
                    {formatDate(activity.date)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-secondary p-3 text-primary">
                  <Clock3 size={20} />
                </div>
                <div>
                  <p className="text-xs text-text-muted">
                    Waktu
                  </p>
                  <p className="mt-1 font-semibold text-text">
                    {activity.startTime} - {activity.endTime} WITA
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:col-span-2">
                <div className="rounded-xl bg-secondary p-3 text-primary">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs text-text-muted">
                    Lokasi
                  </p>
                  <p className="mt-1 font-semibold text-text">
                    {activity.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:col-span-2">
                <div className="rounded-xl bg-secondary p-3 text-primary">
                  <Tag size={20} />
                </div>
                <div>
                  <p className="text-xs text-text-muted">
                    Kategori Kegiatan
                  </p>
                  <p className="mt-1 font-semibold text-text">
                    {activity.category}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Description */}
          <section className="mt-6 rounded-2xl border border-border bg-white p-5 shadow-soft sm:p-7">
            <h2 className="text-lg font-bold text-text">
              Deskripsi Program
            </h2>

            <p className="mt-4 text-sm leading-8 text-text-muted">
              {activity.description}
            </p>

            {activity.status === "Dibatalkan" && (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700">
                Kegiatan ini dibatalkan. Silakan memperhatikan informasi
                jadwal kegiatan lainnya melalui halaman kalender kegiatan.
              </div>
            )}
          </section>

          {/* Dokumentasi Kegiatan */}
          <section className="mt-10">
            <div className="mb-5">
              <h2 className="text-2xl font-bold text-primary-dark">
                Dokumentasi Kegiatan
              </h2>

              <p className="mt-2 text-sm text-text-muted">
                Informasi dan dokumentasi pelaksanaan kegiatan.
              </p>
            </div>

            <ActivityGallery
              title={activity.title}
              images={
                activity.status === "Akan Datang"
                  ? ["/images/kegiatan/coming-soon.jpg"]
                  : activity.status === "Dibatalkan"
                    ? ["/images/kegiatan/dibatalkan.jpg"]
                    : activity.documentation ?? []
              }
            />
          </section>

        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-4">
          <div className="rounded-2xl border border-border bg-white p-5 shadow-soft">
            <h2 className="font-bold text-text">
              Kegiatan Terkait
            </h2>

            {relatedActivities.length > 0 ? (
              <div className="mt-4 divide-y divide-border">
                {relatedActivities.map((item) => (
                  <Link
                    key={item.id}
                    href={`/kegiatan/${item.slug}`}
                    className="block py-4 first:pt-0 last:pb-0"
                  >
                    <p className="font-semibold text-text transition hover:text-primary">
                      {item.title}
                    </p>
                    <p className="mt-2 text-xs text-text-muted">
                      {formatDate(item.date)} · {item.startTime} WITA
                    </p>
                    <span className="mt-2 inline-block text-xs font-semibold text-primary">
                      Lihat detail →
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-text-muted">
                Belum ada kegiatan terkait dalam kategori ini.
              </p>
            )}
          </div>

          <Link
            href="/kegiatan/semua"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            <CalendarDays size={17} />
            Lihat Semua Kegiatan
          </Link>
        </aside>
      </div>
    </main>
  );
}
