
import type { Metadata } from "next";

import ServiceHero from "@/components/layanan-puskesmas/ServiceHero";
import ServiceGrid from "@/components/layanan-puskesmas/ServiceGrid";
import HealthTools from "@/components/layanan-puskesmas/HealthTools";
import { getPublicServices } from "@/lib/supabase/queries/services";

export const metadata: Metadata = {
  title: "Layanan Puskesmas",
  description:
    "Informasi layanan kesehatan Puskesmas, meliputi cek kesehatan, kesehatan ibu dan anak, imunisasi, pelayanan gizi, dan layanan lainnya.",
  alternates: {
    canonical: "/layanan-puskesmas",
  },
};

export default async function LayananPuskesmasPage() {
  const services = await getPublicServices();

  return (
    <main className="min-h-screen bg-surface">
      <ServiceHero />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ServiceGrid services={services} />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20">
        <HealthTools />
      </div>
    </main>
  );
}
