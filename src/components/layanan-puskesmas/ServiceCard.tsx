
import Link from "next/link";
import {
  Activity,
  Apple,
  ArrowUpRight,
  Baby,
  HeartPulse,
  Pill,
  ShieldCheck,
  Smile,
  Stethoscope,
  Syringe,
} from "lucide-react";

import type { PuskesmasService } from "@/lib/supabase/queries/services";

const serviceIcons = {
  Stethoscope,
  Baby,
  Syringe,
  Apple,
  Smile,
  HeartPulse,
  Pill,
  Activity,
  ShieldCheck,
};

interface ServiceCardProps {
  service: PuskesmasService;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon =
    serviceIcons[service.icon as keyof typeof serviceIcons] ??
    HeartPulse;

  return (
    <Link
      href={`/layanan-puskesmas/${service.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <div className="mb-5 flex items-start justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary transition duration-300 group-hover:bg-primary group-hover:text-white">
          <Icon size={28} strokeWidth={1.8} />
        </div>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-text-muted transition group-hover:bg-secondary group-hover:text-primary">
          <ArrowUpRight size={19} />
        </div>
      </div>

      <h3 className="text-lg font-bold leading-snug text-text group-hover:text-primary-dark">
        {service.name}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-7 text-text-muted">
        {service.description ||
          "Informasi pelayanan kesehatan untuk masyarakat."}
      </p>

      <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary">
        Lihat detail layanan
        <ArrowUpRight
          size={16}
          className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </div>
    </Link>
  );
}
