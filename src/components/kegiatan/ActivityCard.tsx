
import Link from "next/link";
import {
  CalendarDays,
  Clock3,
  MapPin,
  ArrowRight,
} from "lucide-react";

import {
  type Activity,
  type ActivityCategory,
} from "@/data/activities";

type ActivityCardProps = {
  activity: Activity;
};

const categoryStyles: Record<ActivityCategory, string> = {
  Posyandu: "bg-emerald-50 text-emerald-700",
  Penyuluhan: "bg-sky-50 text-sky-700",
  Pemeriksaan: "bg-amber-50 text-amber-700",
  "Kegiatan Puskesmas": "bg-violet-50 text-violet-700",
};

const statusStyles = {
  "Akan Datang": "bg-sky-50 text-sky-700",
  Terlaksana: "bg-emerald-50 text-emerald-700",
  Dibatalkan: "bg-red-50 text-red-700",
};

function formatDate(dateString: string) {
  const [year, month, day] = dateString.split("-").map(Number);

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
}

export default function ActivityCard({
  activity,
}: ActivityCardProps) {
  return (
    <Link
      href={`/kegiatan/${activity.slug}`}
      className="group block"
      aria-label={`Lihat detail ${activity.title}`}
    >
      <article
        className={`h-full rounded-xl border bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:shadow-card ${
          activity.status === "Dibatalkan"
            ? "border-red-200 hover:border-red-400"
            : "border-border hover:border-primary"
        }`}
      >
        {/* Category and Status */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              categoryStyles[activity.category]
            }`}
          >
            {activity.category}
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              statusStyles[activity.status]
            }`}
          >
            {activity.status}
          </span>
        </div>

        {/* Activity Title */}
        <h3 className="mt-4 text-base font-bold leading-snug text-text transition group-hover:text-primary">
          {activity.title}
        </h3>

        {/* Description */}
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-text-muted">
          {activity.description}
        </p>

        {/* Activity Information */}
        <div className="mt-4 space-y-2.5 text-xs text-text-muted">
          <div className="flex items-start gap-2">
            <CalendarDays
              size={15}
              className="mt-0.5 shrink-0 text-primary"
            />
            <span>{formatDate(activity.date)}</span>
          </div>

          <div className="flex items-start gap-2">
            <Clock3
              size={15}
              className="mt-0.5 shrink-0 text-primary"
            />
            <span>
              {activity.startTime} - {activity.endTime} WITA
            </span>
          </div>

          <div className="flex items-start gap-2">
            <MapPin
              size={15}
              className="mt-0.5 shrink-0 text-primary"
            />
            <span>{activity.location}</span>
          </div>
        </div>

        {/* Detail Link */}
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
          <span className="text-xs font-semibold text-primary">
            Lihat detail kegiatan
          </span>

          <ArrowRight
            size={16}
            className="text-primary transition-transform group-hover:translate-x-1"
          />
        </div>
      </article>
    </Link>
  );
}
