import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  FlaskConical,
} from "lucide-react";

import Reveal from "@/components/animations/Reveal";
import {
  getPublicServiceBySlug,
  getPublicLaboratoryExaminations,
} from "@/lib/supabase/queries/services";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getPublicServiceBySlug(slug);

  if (!service) {
    return { title: "Layanan Tidak Ditemukan" };
  }

  return {
    title: service.name,
    description: service.description ?? `Informasi ${service.name} di Puskesmas.`,
    alternates: {
      canonical: `/layanan-puskesmas/${slug}`,
    },
  };
}

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatSectionTitle(value: string) {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;

  const service = await getPublicServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const isHealthCheck = service.slug === "cek-kesehatan";

  const examinations = isHealthCheck
    ? await getPublicLaboratoryExaminations(service.id)
    : [];

  const content = service.content as {
    sections?: {
      title?: string;
      description?: string;
      items?: string[];
    }[];
  } | null;

  return (
    <main className="min-h-screen bg-surface pb-20">
      {/* Hero */}
      <section className="bg-primary-dark px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <Link
              href="/layanan-puskesmas"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-teal-100 transition hover:text-white"
            >
              <ArrowLeft size={18} />
              Kembali ke Layanan Puskesmas
            </Link>

            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-teal-200">
              Informasi Layanan Puskesmas
            </p>

            <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">
              {service.name}
            </h1>

            {service.description && (
              <p className="mt-5 max-w-2xl text-base leading-8 text-teal-50 sm:text-lg">
                {service.description}
              </p>
            )}
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-5 py-12 sm:px-8">
        {/* Gambar layanan */}
        {service.image && (
          <Reveal>
            <div className="overflow-hidden rounded-3xl bg-white shadow-card">
              <img
                src={service.image}
                alt={service.name}
                className="max-h-[440px] w-full object-cover"
              />
            </div>
          </Reveal>
        )}

        {/* Isi detail dari JSONB */}
        {content?.sections?.map((section, index) => (
          <Reveal key={`${section.title}-${index}`}>
            <section className="rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-8">
              <h2 className="text-xl font-bold text-text sm:text-2xl">
                {section.title}
              </h2>

              {section.description && (
                <p className="mt-4 leading-8 text-text-muted">
                  {section.description}
                </p>
              )}

              {section.items && section.items.length > 0 && (
                <ul className="mt-5 space-y-3">
                  {section.items.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="flex items-start gap-3 text-text-muted"
                    >
                      <CheckCircle2
                        size={19}
                        className="mt-1 shrink-0 text-primary"
                      />
                      <span className="leading-7">{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </Reveal>
        ))}

        {/* Pemeriksaan Laboratorium */}
        {isHealthCheck && (
          <Reveal>
            <section>
              <div className="mb-7">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-primary-dark">
                  <FlaskConical size={17} />
                  Pemeriksaan Laboratorium
                </div>

                <h2 className="text-2xl font-bold text-text sm:text-3xl">
                  Daftar Pemeriksaan Laboratorium
                </h2>

                <p className="mt-3 leading-7 text-text-muted">
                  Informasi jenis pemeriksaan dan biaya pelayanan laboratorium.
                </p>
              </div>

              {examinations.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {examinations.map((exam) => (
                    <article
                      key={exam.id}
                      className="rounded-2xl border border-border bg-white p-6 shadow-soft"
                    >
                      <h3 className="text-lg font-bold text-text">
                        {exam.title}
                      </h3>

                      <p className="mt-3 text-xl font-bold text-primary-dark">
                        {formatRupiah(Number(exam.price))}
                      </p>

                      {exam.duration_minutes && (
                        <p className="mt-3 flex items-center gap-2 text-sm text-text-muted">
                          <Clock size={16} />
                          {exam.duration_minutes} menit
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-border bg-white p-8 text-center text-text-muted">
                  Informasi pemeriksaan laboratorium belum tersedia.
                </div>
              )}
            </section>
          </Reveal>
        )}

        <div className="pt-4">
          <Link
            href="/layanan-puskesmas"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary-dark"
          >
            <ArrowLeft size={18} />
            Kembali ke Semua Layanan
          </Link>
        </div>
      </div>
    </main>
  );
}