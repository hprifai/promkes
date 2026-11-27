
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ArticleCards from "../edukasi/ArticleCards";
import { articles } from "@/data/articles";

export default function LatestArticles() {
  // Ambil maksimal 3 artikel dari data utama
  const latestArticles = articles.slice(0, 3);

  return (
    <section className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-sm font-bold text-primary">
              ARTIKEL & EDUKASI
            </span>

            <h2 className="mt-5 text-3xl font-extrabold text-primary-dark sm:text-4xl">
              Informasi Kesehatan Terbaru
            </h2>

            <p className="mt-4 leading-7 text-text-muted">
              Temukan informasi dan tips kesehatan untuk
              membantu Anda dan keluarga menjalani
              kehidupan yang lebih sehat.
            </p>
          </div>

          <Link
            href="/edukasi"
            className="inline-flex min-h-12 items-center gap-2 self-start font-bold text-primary transition-colors hover:text-primary-dark sm:self-auto"
          >
            Lihat Semua Artikel
            <ArrowRight size={19} />
          </Link>
        </div>

        {/* Article Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestArticles.map((article) => (
            <ArticleCards
              key={article.slug}
              article={article}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
