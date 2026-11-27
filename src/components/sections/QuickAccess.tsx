
import Link from "next/link";
import {
  BookOpen,
  CalendarDays,
  HeartPulse,
  Stethoscope,
  ArrowUpRight,
} from "lucide-react";

const quickLinks = [
  {
    title: "Edukasi Kesehatan",
    description: "Artikel dan tips menjaga kesehatan.",
    href: "/edukasi",
    icon: BookOpen,
  },
  {
    title: "Jadwal Posyandu",
    description: "Informasi jadwal pelayanan Posyandu.",
    href: "/kegiatan",
    icon: CalendarDays,
  },
  {
    title: "Layanan Promkes",
    description: "Kenali program promosi kesehatan.",
    href: "/layanan",
    icon: HeartPulse,
  },
  {
    title: "Cek Kesehatan",
    description: "Layanan cek kesehatan yang tersedia",
    href: "/cek-kesehatan",
    icon: Stethoscope,
  },
];

export default function QuickAccess() {
  return (
    <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickLinks.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.title}
              href={item.href}
              className="group flex min-h-36 items-start gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-card transition-all hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg sm:p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <Icon size={25} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-bold leading-snug text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-text-muted">
                  {item.description}
                </p>

                <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary">
                  Lihat informasi
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
