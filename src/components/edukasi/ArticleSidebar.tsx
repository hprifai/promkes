
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ArrowUpRight } from "lucide-react";
import type { Article } from "@/data/articles";

type ArticleSidebarProps = {
  currentArticle: Article;
  articles: Article[];
};

export default function ArticleSidebar({
  currentArticle,
  articles,
}: ArticleSidebarProps) {
  const [activeTab, setActiveTab] = useState<
    "related" | "popular"
  >("related");

  const relatedArticles = articles
    .filter(
      (article) =>
        article.slug !== currentArticle.slug &&
        article.category === currentArticle.category
    )
    .slice(0, 4);

  const popularArticles = articles
    .filter(
      (article) =>
        article.slug !== currentArticle.slug &&
        article.popular === true
    )
    .slice(0, 4);

  const displayedArticles =
    activeTab === "related"
      ? relatedArticles
      : popularArticles;

  return (
    <aside className="h-fit rounded-2xl border border-border bg-white shadow-soft">
      {/* Tab Navigation */}
      <div className="grid grid-cols-2 border-b border-border p-2">
        <button
          type="button"
          onClick={() => setActiveTab("related")}
          className={`rounded-lg px-3 py-3 text-sm font-bold transition-colors ${
            activeTab === "related"
              ? "bg-primary text-white"
              : "text-text-muted hover:bg-secondary hover:text-primary"
          }`}
        >
          Artikel Terkait
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("popular")}
          className={`rounded-lg px-3 py-3 text-sm font-bold transition-colors ${
            activeTab === "popular"
              ? "bg-primary text-white"
              : "text-text-muted hover:bg-secondary hover:text-primary"
          }`}
        >
          Artikel Populer
        </button>
      </div>

      {/* Article List */}
      <div className="p-4">
        <h3 className="mb-4 text-lg font-bold text-primary-dark">
          {activeTab === "related"
            ? "Artikel Terkait"
            : "Artikel Populer"}
        </h3>

        {displayedArticles.length > 0 ? (
          <div className="space-y-5">
            {displayedArticles.map((article) => (
              <article
                key={article.slug}
                className="group"
              >
                <Link
                  href={`/edukasi/${article.slug}`}
                  className="flex gap-3"
                >
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-surface">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="96px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="min-w-0">
                    <span className="text-xs font-semibold text-primary">
                      {article.category}
                    </span>

                    <h4 className="mt-1 line-clamp-3 text-sm font-bold leading-5 text-text-primary transition-colors group-hover:text-primary">
                      {article.title}
                    </h4>

                    <span className="mt-2 flex items-center gap-1 text-xs text-text-muted">
                      <CalendarDays size={13} />
                      {article.date}
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-surface px-4 py-8 text-center">
            <p className="text-sm text-text-muted">
              Belum ada artikel yang tersedia.
            </p>
          </div>
        )}

        <Link
          href="/edukasi"
          className="mt-6 flex items-center justify-center gap-2 border-t border-border pt-4 text-sm font-bold text-primary transition-colors hover:text-primary-dark"
        >
          Lihat Semua Artikel
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </aside>
  );
}
