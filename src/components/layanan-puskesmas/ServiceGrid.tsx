
import Reveal from "../animations/Reveal";
import ServiceCard from "./ServiceCard";
import type { PuskesmasService } from "@/lib/supabase/queries/services";

interface ServiceGridProps {
  services: PuskesmasService[];
}

export default function ServiceGrid({ services }: ServiceGridProps) {
  return (
    <section
      id="daftar-layanan"
      className="scroll-mt-24 py-16 sm:py-20"
    >
      <Reveal>
        <div className="mb-10 max-w-2xl">
          <div className="mb-3 inline-flex rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-primary-dark">
            Pelayanan Kami
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
            Pilihan Layanan Kesehatan
          </h2>

          <p className="mt-4 leading-7 text-text-muted">
            Pilih layanan kesehatan untuk mengetahui informasi,
            jenis pelayanan, persyaratan, dan alur pelayanan
            yang tersedia di Puskesmas.
          </p>
        </div>
      </Reveal>

      {services.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.08}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-white px-6 py-12 text-center">
          <p className="font-semibold text-text">
            Informasi layanan belum tersedia.
          </p>
          <p className="mt-2 text-sm text-text-muted">
            Silakan kunjungi kembali halaman ini nanti.
          </p>
        </div>
      )}
    </section>
  );
}
