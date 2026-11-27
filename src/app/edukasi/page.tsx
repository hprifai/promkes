
import type { Metadata } from "next";
import { BookOpenCheck } from "lucide-react";
import ArticleExplorer from "@/components/edukasi/ArticleExplorer";

export const metadata: Metadata = {
  title: "Edukasi Kesehatan",
  description:
    "Temukan artikel, informasi, dan edukasi kesehatan untuk masyarakat.",
};

export default function EdukasiPage() {
  return (
    <main className="min-h-screen bg-surface">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-primary-dark py-16 sm:py-20">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-primary-light/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
              <BookOpenCheck size={17} />
              Portal Informasi Kesehatan
            </div>

            <h1 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              Edukasi Kesehatan
              <span className="block text-teal-300">
                untuk Semua
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
              Tingkatkan pengetahuan dan kesadaran kesehatan
              melalui informasi yang mudah dipahami untuk
              Anda dan keluarga.
            </p>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-extrabold text-text sm:text-3xl">
              Artikel Kesehatan
            </h2>

            <p className="mt-2 text-text-muted">
              Temukan informasi sesuai kebutuhan kesehatan Anda.
            </p>
          </div>

          <ArticleExplorer />
        </div>
      </section>
    </main>
  );
}
