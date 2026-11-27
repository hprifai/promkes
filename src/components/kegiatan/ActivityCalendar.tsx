
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CalendarCheck,
  CalendarX,
  ListFilter,
  RotateCcw,
  ArrowRight,
} from "lucide-react";

import {
  activities,
  type Activity,
  type ActivityCategory,
  type ActivityStatus,
} from "@/data/activities";

import ActivityCard from "./ActivityCard";

// ======================================================
// KONSTANTA
// ======================================================

const WEEKDAYS = [
  "Sen",
  "Sel",
  "Rab",
  "Kam",
  "Jum",
  "Sab",
  "Min",
];

const MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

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

// ======================================================
// HELPER FUNCTIONS
// ======================================================

// Menghasilkan tanggal lokal dalam format YYYY-MM-DD.
function getLocalDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Mengubah tanggal menjadi format Indonesia.
function formatDate(dateString: string): string {
  const [year, month, day] = dateString.split("-").map(Number);

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
}

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function ActivityCalendar() {
  const today = new Date();
  const todayString = getLocalDateString(today);

  // ----------------------------------------------------
  // STATE
  // ----------------------------------------------------

  const [currentMonth, setCurrentMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );

  // null berarti seluruh tanggal pada bulan aktif.
  const [selectedDate, setSelectedDate] = useState<string | null>(
    null
  );

  const [selectedCategory, setSelectedCategory] = useState<
    ActivityCategory | "Semua"
  >("Semua");

  const [selectedStatus, setSelectedStatus] = useState<
    ActivityStatus | "Semua"
  >("Semua");

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  // ----------------------------------------------------
  // KEGIATAN BULAN AKTIF
  // ----------------------------------------------------

  const monthActivities = useMemo(() => {
    return activities.filter((activity) => {
      const [activityYear, activityMonth] = activity.date
        .split("-")
        .map(Number);

      return (
        activityYear === year &&
        activityMonth === month + 1
      );
    });
  }, [year, month]);

  // ----------------------------------------------------
  // FILTER KEGIATAN
  // ----------------------------------------------------

  const filteredActivities = useMemo(() => {
    return monthActivities
      .filter((activity) => {
        // Jika tanggal tidak dipilih, tampilkan seluruh
        // kegiatan pada bulan yang sedang dibuka.
        const matchesDate =
          selectedDate === null ||
          activity.date === selectedDate;

        // Filter kategori.
        const matchesCategory =
          selectedCategory === "Semua" ||
          activity.category === selectedCategory;

        // Filter status.
        const matchesStatus =
          selectedStatus === "Semua" ||
          activity.status === selectedStatus;

        return (
          matchesDate &&
          matchesCategory &&
          matchesStatus
        );
      })
      .sort((a, b) => {
        // Urutkan berdasarkan tanggal.
        const dateComparison = a.date.localeCompare(b.date);

        if (dateComparison !== 0) {
          return dateComparison;
        }

        // Jika tanggal sama, urutkan berdasarkan jam.
        return a.startTime.localeCompare(b.startTime);
      });
  }, [
    monthActivities,
    selectedDate,
    selectedCategory,
    selectedStatus,
  ]);

  // ----------------------------------------------------
  // SUSUNAN TANGGAL KALENDER
  // Kalender dimulai dari hari Senin.
  // ----------------------------------------------------

  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const mondayFirstOffset = (firstDay.getDay() + 6) % 7;

    const days: (Date | null)[] = [];

    // Tanggal kosong sebelum tanggal 1.
    for (let i = 0; i < mondayFirstOffset; i++) {
      days.push(null);
    }

    // Seluruh tanggal pada bulan aktif.
    for (let day = 1; day <= lastDay.getDate(); day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  }, [year, month]);

  // ----------------------------------------------------
  // KELOMPOK KEGIATAN BERDASARKAN TANGGAL
  // ----------------------------------------------------

  const activitiesByDate = useMemo(() => {
    const grouped: Record<string, Activity[]> = {};

    monthActivities.forEach((activity) => {
      if (!grouped[activity.date]) {
        grouped[activity.date] = [];
      }

      grouped[activity.date].push(activity);
    });

    return grouped;
  }, [monthActivities]);

  // ----------------------------------------------------
  // RINGKASAN KEGIATAN
  // ----------------------------------------------------

  const upcomingCount = monthActivities.filter(
    (activity) => activity.status === "Akan Datang"
  ).length;

  const completedCount = monthActivities.filter(
    (activity) => activity.status === "Terlaksana"
  ).length;

  const cancelledCount = monthActivities.filter(
    (activity) => activity.status === "Dibatalkan"
  ).length;

  // ----------------------------------------------------
  // NAVIGASI BULAN
  // ----------------------------------------------------

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
    setSelectedDate(null);
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
    setSelectedDate(null);
  };

  const goToToday = () => {
    setCurrentMonth(
      new Date(today.getFullYear(), today.getMonth(), 1)
    );

    setSelectedDate(null);
    setSelectedCategory("Semua");
    setSelectedStatus("Semua");
  };

  // ----------------------------------------------------
  // INTERAKSI TANGGAL
  // ----------------------------------------------------

  const handleDateClick = (dateString: string) => {
    setSelectedDate((previous) =>
      previous === dateString ? null : dateString
    );
  };

  // ----------------------------------------------------
  // RESET FILTER
  // ----------------------------------------------------

  const clearFilters = () => {
    setSelectedDate(null);
    setSelectedCategory("Semua");
    setSelectedStatus("Semua");
  };

  const hasActiveFilters =
    selectedDate !== null ||
    selectedCategory !== "Semua" ||
    selectedStatus !== "Semua";

  // ======================================================
  // RENDER
  // ======================================================

  return (
    <div className="space-y-6">

      {/* ==================================================
          SUMMARY CARDS
      ================================================== */}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

        {/* Akan Datang */}
        <div className="rounded-2xl border border-border bg-white p-4 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-text-muted">
                Akan Datang
              </p>

              <p className="mt-2 text-2xl font-bold text-sky-600">
                {upcomingCount}
              </p>
            </div>

            <div className="rounded-xl bg-sky-50 p-3 text-sky-600">
              <CalendarDays size={22} />
            </div>
          </div>
        </div>

        {/* Terlaksana */}
        <div className="rounded-2xl border border-border bg-white p-4 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-text-muted">
                Terlaksana
              </p>

              <p className="mt-2 text-2xl font-bold text-emerald-600">
                {completedCount}
              </p>
            </div>

            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <CalendarCheck size={22} />
            </div>
          </div>
        </div>

        {/* Dibatalkan */}
        <div className="rounded-2xl border border-border bg-white p-4 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-text-muted">
                Dibatalkan
              </p>

              <p className="mt-2 text-2xl font-bold text-red-600">
                {cancelledCount}
              </p>
            </div>

            <div className="rounded-xl bg-red-50 p-3 text-red-600">
              <CalendarX size={22} />
            </div>
          </div>
        </div>

      </div>

      {/* ==================================================
          CALENDAR AND ACTIVITY LIST
      ================================================== */}

      <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">

        {/* ==================================================
            CALENDAR
        ================================================== */}

        <section className="min-w-0 lg:col-span-5">

          {/* Sticky Calendar Card */}
          <div className="rounded-2xl border border-border bg-white p-3 shadow-soft sm:p-5 lg:sticky lg:top-24">

            {/* Calendar Header */}
            <div className="flex items-center justify-between gap-2">

              <div>
                <h2 className="text-lg font-bold text-text">
                  Kalender Kegiatan
                </h2>

                <p className="mt-0.1 text-xs text-text-muted">
                  Pilih tanggal untuk melihat kegiatan
                </p>
              </div>

              <button
                type="button"
                onClick={goToToday}
                className="shrink-0 rounded-lg border border-border px-3 py-2 text-xs font-semibold text-primary transition hover:border-primary hover:bg-secondary-light"
              >
                Hari Ini
              </button>

            </div>

            {/* Month Navigation */}
            <div className="mt-6 flex items-center justify-between">

              <button
                type="button"
                onClick={goToPreviousMonth}
                aria-label="Bulan sebelumnya"
                className="rounded-lg border border-border p-2 text-text-muted transition hover:border-primary hover:text-primary"
              >
                <ChevronLeft size={18} />
              </button>

              <h3 className="text-base font-bold text-text">
                {MONTHS[month]} {year}
              </h3>

              <button
                type="button"
                onClick={goToNextMonth}
                aria-label="Bulan berikutnya"
                className="rounded-lg border border-border p-2 text-text-muted transition hover:border-primary hover:text-primary"
              >
                <ChevronRight size={18} />
              </button>

            </div>

            {/* Weekdays */}
            <div className="mt-1 grid grid-cols-7 gap-1">

              {WEEKDAYS.map((day) => (
                <div
                  key={day}
                  className="py-1 text-center text-xs font-semibold text-text-muted"
                >
                  {day}
                </div>
              ))}

            </div>

            {/* Calendar Dates */}
            <div className="grid grid-cols-7 gap-1">

              {calendarDays.map((date, index) => {

                if (!date) {
                  return (
                    <div
                      key={`empty-${index}`}
                      className="aspect-square"
                    />
                  );
                }

                const dateString = getLocalDateString(date);

                const dayActivities =
                  activitiesByDate[dateString] || [];

                const isSelected = selectedDate === dateString;
                const isToday = todayString === dateString;

                const hasCancelledActivity =
                  dayActivities.some(
                    (activity) =>
                      activity.status === "Dibatalkan"
                  );

                const hasCompletedActivity =
                  dayActivities.some(
                    (activity) =>
                      activity.status === "Terlaksana"
                  );

                const hasUpcomingActivity =
                  dayActivities.some(
                    (activity) =>
                      activity.status === "Akan Datang"
                  );

                let dateStyle =
                  "bg-white text-text hover:bg-secondary-light";

                // Tanggal dengan kegiatan dibatalkan.
                if (hasCancelledActivity) {
                  dateStyle =
                    "bg-red-50 text-red-700 hover:bg-red-100";
                }

                // Penanda hari ini.
                if (isToday && !isSelected) {
                  dateStyle += " ring-1 ring-primary";
                }

                // Tanggal yang dipilih.
                if (isSelected) {
                  dateStyle = hasCancelledActivity
                    ? "bg-red-600 text-white"
                    : "bg-primary text-white";
                }

                return (
                  <button
                    key={dateString}
                    type="button"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => handleDateClick(dateString)}
                    aria-label={`${date.getDate()} ${MONTHS[month]} ${year}${
                      dayActivities.length > 0
                        ? `, ${dayActivities.length} kegiatan`
                        : ""
                    }`}
                    aria-pressed={isSelected}
                    className={`relative flex aspect-square flex-col items-center justify-center rounded-lg text-sm font-semibold transition ${dateStyle}`}
                  >

                    <span>{date.getDate()}</span>

                    {/* Activity Indicators */}
                    {dayActivities.length > 0 && (
                      <span className="mt-1 flex items-center justify-center gap-0.5">

                        {hasCancelledActivity && (
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isSelected
                                ? "bg-white"
                                : "bg-red-500"
                            }`}
                          />
                        )}

                        {hasCompletedActivity && (
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isSelected
                                ? "bg-white"
                                : "bg-emerald-500"
                            }`}
                          />
                        )}

                        {hasUpcomingActivity && (
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isSelected
                                ? "bg-white"
                                : "bg-sky-500"
                            }`}
                          />
                        )}

                      </span>
                    )}

                  </button>
                );
              })}

            </div>

            {/* Calendar Legend */}
            <div className="mt-5 border-t border-border pt-4">

              <p className="mb-3 text-xs font-semibold text-text-muted">
                Keterangan
              </p>

              <div className="flex flex-wrap gap-x-4 gap-y-2">

                <div className="flex items-center gap-2 text-xs text-text-muted">
                  <span className="h-2 w-2 rounded-full bg-sky-500" />
                  Akan datang
                </div>

                <div className="flex items-center gap-2 text-xs text-text-muted">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Terlaksana
                </div>

                <div className="flex items-center gap-2 text-xs text-text-muted">
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  Dibatalkan
                </div>

              </div>
            </div>

            {/* Link All Activities */}
            {selectedDate && (
              <Link
                href="/kegiatan/semua"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold text-text-muted transition hover:border-primary hover:text-primary"
              >
                Lihat Semua Kegiatan
                <ArrowRight size={14} />
              </Link>
            )}

          </div>
        </section>

        {/* ==================================================
            ACTIVITY LIST
        ================================================== */}

        <section className="min-w-0 [overflow-anchor:none] lg:col-span-7">

          <div className="rounded-2xl border border-border bg-white p-4 shadow-soft sm:p-5">

            {/* Activity List Header */}
            <div className="flex flex-wrap items-start justify-between gap-3">

              <div>
                <h2 className="text-lg font-bold text-text">
                  Daftar Kegiatan
                </h2>

                <p className="mt-1 text-xs leading-5 text-text-muted">
                  {selectedDate
                    ? `Kegiatan pada ${formatDate(selectedDate)}`
                    : `Daftar kegiatan bulan ${MONTHS[month]} ${year}`}
                </p>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                >
                  <RotateCcw size={14} />
                  Reset filter
                </button>
              )}

            </div>

            {/* Category Filter */}
            <div className="mt-5">

              <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-text-muted">
                <ListFilter size={15} />
                Filter kategori
              </div>

              <div className="flex flex-wrap gap-2">

                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={selectedCategory === category}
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

            {/* Status Filter */}
            <div className="mt-4">

              <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-text-muted">
                <ListFilter size={15} />
                Filter status
              </div>

              <div className="flex flex-wrap gap-2">

                {statuses.map((status) => {

                  const isActive = selectedStatus === status;

                  let activeStyle =
                    "border-primary bg-primary text-white";

                  if (status === "Akan Datang") {
                    activeStyle =
                      "border-sky-600 bg-sky-600 text-white";
                  } else if (status === "Terlaksana") {
                    activeStyle =
                      "border-emerald-600 bg-emerald-600 text-white";
                  } else if (status === "Dibatalkan") {
                    activeStyle =
                      "border-red-600 bg-red-600 text-white";
                  }

                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setSelectedStatus(status)}
                      aria-pressed={isActive}
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                        isActive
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

            {/* Result Count */}
            <div className="mt-5 flex items-center justify-between border-b border-border pb-3">

              <p className="text-xs text-text-muted">
                Menampilkan{" "}
                <span className="font-bold text-text">
                  {filteredActivities.length}
                </span>{" "}
                dari {monthActivities.length} kegiatan
              </p>

              {selectedDate && (
                <button
                  type="button"
                  onClick={() => setSelectedDate(null)}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Hapus tanggal
                </button>
              )}

            </div>

            {/* Activity Cards */}
            <div className="mt-4 space-y-3">

              {filteredActivities.length > 0 ? (

                filteredActivities.map((activity) => (
                  <ActivityCard
                    key={activity.id}
                    activity={activity}
                  />
                ))

              ) : (

                <div className="rounded-xl border border-dashed border-border bg-surface px-5 py-12 text-center">

                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-text-muted shadow-sm">
                    <CalendarX size={25} />
                  </div>

                  <h3 className="mt-4 font-semibold text-text">
                    Tidak Ada Kegiatan
                  </h3>

                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-text-muted">
                    Tidak ditemukan kegiatan yang sesuai dengan
                    tanggal, kategori, atau status yang dipilih.
                  </p>

                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-primary-dark"
                    >
                      <RotateCcw size={14} />
                      Reset filter
                    </button>
                  )}

                </div>

              )}

            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
