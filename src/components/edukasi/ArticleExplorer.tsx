
"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import ArticleCards from "../edukasi/ArticleCards";
import ArticlePagination from "./ArticlePagination";
import {
  articles,
  type ArticleCategory,
} from "@/data/articles";

const categories: ("Semua" | ArticleCategory)[] = [
  "Semua",
  "Gizi",
  "KIA",
  "PTM",
  "Imunisasi",
  "Umum",
];

const ITEMS_PER_PAGE = 6;

export default function ArticleExplorer() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<"Semua" | ArticleCategory>("Semua");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredArticles = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === "Semua" ||
        article.category === selectedCategory;

      const matchesSearch =
        keyword === "" ||
        article.title.toLowerCase().includes(keyword) ||
        article.excerpt.toLowerCase().includes(keyword) ||
        article.category.toLowerCase().includes(keyword);

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  const totalPages = Math.ceil(
    filteredArticles.length / ITEMS_PER_PAGE,
  );

  const safePage = Math.min(
    currentPage,
    Math.max(totalPages, 1),
  );

  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;

  const visibleArticles = filteredArticles.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  function handleSearch(value: string) {
    setSearch(value);
    setCurrentPage(1);
  }

  function handleCategoryChange(
    category: "Semua" | ArticleCategory,
  ) {
    setSelectedCategory(category);
    setCurrentPage(1);
  }

  return (
    <div>
      {/* Search and Filter */}
      <div className="mb-9 rounded-2xl border border-border bg-white p-5 shadow-soft sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-text-light"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => handleSearch(event.target.value)}
              placeholder="Cari artikel kesehatan..."
              aria-label="Cari artikel kesehatan"
              className="min-h-12 rounded-xl border-border bg-surface pl-12 pr-4 text-sm focus:border-primary"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {categories.map((category) => {
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                aria-pressed={isActive}
                className={`min-h-10 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-white text-text-muted hover:border-primary hover:bg-secondary hover:text-primary"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Result Information */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-text-muted">
          Menampilkan{" "}
          <strong className="text-text">
            {filteredArticles.length === 0
              ? 0
              : startIndex + 1}
            {filteredArticles.length > 0 &&
              `–${Math.min(
                startIndex + ITEMS_PER_PAGE,
                filteredArticles.length,
              )}`}
          </strong>{" "}
          dari{" "}
          <strong className="text-text">
            {filteredArticles.length}
          </strong>{" "}
          artikel
        </p>

        {(search || selectedCategory !== "Semua") && (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedCategory("Semua");
              setCurrentPage(1);
            }}
            className="text-sm font-bold text-primary hover:text-primary-dark"
          >
            Reset filter
          </button>
        )}
      </div>

      {/* Article List */}
      {visibleArticles.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleArticles.map((article) => (
            <ArticleCards
              key={article.slug}
              article={article}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-white px-5 py-16 text-center">
          <Search
            size={36}
            className="mx-auto text-text-light"
          />

          <h2 className="mt-4 text-xl font-bold text-text">
            Artikel tidak ditemukan
          </h2>

          <p className="mt-2 text-sm text-text-muted">
            Coba gunakan kata kunci atau kategori yang berbeda.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedCategory("Semua");
              setCurrentPage(1);
            }}
            className="mt-5 min-h-11 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-primary-dark"
          >
            Tampilkan Semua Artikel
          </button>
        </div>
      )}

      {/* Pagination */}
      <ArticlePagination
        currentPage={safePage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
