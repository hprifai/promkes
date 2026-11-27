
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ListFilter,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  CalendarX,
} from "lucide-react";

import {
  activities,
  type ActivityCategory,
  type ActivityStatus,
} from "@/data/activities";

import ActivityCard from "./ActivityCard";

const categories: (ActivityCategory | "Semua")[] = [
  "Semua",
  "Posyandu",
  "Penyuluhan",
  "Pemeriksaan",
  "Kegiatan Puskesmas",
];

const statuses: (ActivityStatus | "Semua")[] = [
  "Semua",
  "Akan Datang",
  "Terlaksana",
  "Dibatalkan",
];

const ITEMS_PER_PAGE = 12;

export default function AllActivities() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<ActivityCategory | "Semua">("Semua");
  const [selectedStatus, setSelectedStatus] =
    useState<ActivityStatus | "Semua">("Semua");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredActivities = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return activities
      .filter((activity) => {
        const matchesSearch =
          !keyword ||
          activity.title.toLowerCase().includes(keyword) ||
          activity.description.toLowerCase().includes(keyword) ||
          activity.location.toLowerCase().includes(keyword);

        const matchesCategory =
          selectedCategory === "Semua" ||
          activity.category === selectedCategory;

        const matchesStatus =
          selectedStatus === "Semua" ||
          activity.status === selectedStatus;

        return (
          matchesSearch &&
          matchesCategory &&
          matchesStatus
        );
      })
      .sort((a, b) => {
        const dateComparison = b.date.localeCompare(a.date);

        if (dateComparison !== 0) return dateComparison;

        return b.startTime.localeCompare(a.startTime);
      });
  }, [search, selectedCategory, selectedStatus]);

  const totalPages = Math.ceil(
    filteredActivities.length / ITEMS_PER_PAGE
  );

  const safePage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  );

  const paginatedActivities = filteredActivities.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("Semua");
    setSelectedStatus("Semua");
    setCurrentPage(1);
  };

  const hasFilters =
    search !== "" ||
    selectedCategory !== "Semua" ||
    selectedStatus !== "Semua";

  return (
    <div>
      {/* Search and Filters */}
      <div className="rounded-2xl border border-border bg-white p-5 shadow-soft">
        <div className="relative">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(1);
            }}
            placeholder="Cari nama kegiatan, deskripsi, atau lokasi..."
            className="w-full rounded-xl border border-border bg-surface py-3 pl-12 pr-4 text-sm text-text outline-none transition placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/10"
          />
        </div>

        {/* Category */}
        <div className="mt-5">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-text-muted">
            <ListFilter size={15} />
            Kategori kegiatan
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setCurrentPage(1);
                }}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === category
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-white text-text-muted hover:border-primary hover:text-primary"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Status */}
        <div className="mt-5">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-text-muted">
            <ListFilter size={15} />
            Status kegiatan
          </div>

          <div className="flex flex-wrap gap-2">
            {statuses.map((status) => {
              const active = selectedStatus === status;

              const activeStyle =
                status === "Dibatalkan"
                  ? "border-red-600 bg-red-600 text-white"
                  : status === "Terlaksana"
                    ? "border-emerald-600 bg-emerald-600 text-white"
                    : status === "Akan Datang"
                      ? "border-sky-600 bg-sky-600 text-white"
                      : "border-primary bg-primary text-white";

              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => {
                    setSelectedStatus(status);
                    setCurrentPage(1);
                  }}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? activeStyle
                      : "border-border bg-white text-text-muted hover:border-primary hover:text-primary"
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        {hasFilters && (
          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
            >
              <RotateCcw size={14} />
              Reset filter
            </button>
          </div>
        )}
      </div>

      {/* Result Information */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-text">
            Daftar Program dan Kegiatan
          </h2>
          <p className="mt-1 text-xs text-text-muted">
            Ditemukan {filteredActivities.length} kegiatan
          </p>
        </div>

        <p className="text-xs text-text-muted">
          Halaman {safePage} dari {Math.max(totalPages, 1)}
        </p>
      </div>

      {/* Activity Cards */}
      {paginatedActivities.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {paginatedActivities.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
            />
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-border bg-white px-5 py-14 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-surface text-text-muted">
            <CalendarX size={25} />
          </div>

          <h3 className="mt-4 font-semibold text-text">
            Kegiatan Tidak Ditemukan
          </h3>

          <p className="mt-2 text-sm text-text-muted">
            Coba gunakan kata kunci atau filter yang berbeda.
          </p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() =>
              setCurrentPage((page) => Math.max(1, page - 1))
            }
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-text-muted transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={15} />
            Sebelumnya
          </button>

          {Array.from(
            { length: totalPages },
            (_, index) => index + 1
          )
            .filter((page) => {
              return (
                page === 1 ||
                page === totalPages ||
                Math.abs(page - safePage) <= 1
              );
            })
            .map((page, index, visiblePages) => {
              const previousPage = visiblePages[index - 1];

              return (
                <span
                  key={page}
                  className="contents"
                >
                  {previousPage &&
                    page - previousPage > 1 && (
                      <span className="px-1 text-text-muted">
                        ...
                      </span>
                    )}

                  <button
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    aria-current={
                      safePage === page ? "page" : undefined
                    }
                    className={`h-9 min-w-9 rounded-lg px-3 text-xs font-semibold transition ${
                      safePage === page
                        ? "bg-primary text-white"
                        : "border border-border bg-white text-text-muted hover:border-primary hover:text-primary"
                    }`}
                  >
                    {page}
                  </button>
                </span>
              );
            })}

          <button
            type="button"
            disabled={safePage === totalPages}
            onClick={() =>
              setCurrentPage((page) =>
                Math.min(totalPages, page + 1)
              )
            }
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-text-muted transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            Berikutnya
            <ChevronRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
