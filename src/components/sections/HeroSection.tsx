
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, HeartPulse } from "lucide-react";


export default function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-primary-dark sm:min-h-[680px]">
      {/* Background Image */}
      <Image
        src="/images/hero.jpg"
        alt="Pelayanan konsultasi kesehatan di Puskesmas"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />

      {/* Teal Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-l from-[#102F32]/95 via-[#102F32]/55 to-[#102F32]/40" />

      {/* Subtle Bottom Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-l from-[#102F32]/35 to-transparent" />

      {/* Content */}
      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
        <div className="max-w-3xl">

          {/* Eyebrow */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
            <HeartPulse size={17} className="text-teal-400" />
            Promosi Kesehatan Puskesmas
          </div>

          {/* Heading */}
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Masyarakat Sehat,
            <span className="mt-0 block text-teal-400">
              Dimulai dari Kita
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
            Dapatkan informasi, edukasi, dan kegiatan kesehatan
            untuk meningkatkan pengetahuan serta kesadaran
            masyarakat dalam menerapkan pola hidup sehat.
          </p>

          {/* Actions */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/edukasi"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-lg bg-white px-7 py-4 font-bold text-black shadow-lg transition-all hover:-translate-y-0.5 hover:bg-teal-300"
            >
              Jelajahi Edukasi
              <ArrowRight size={19} />
            </Link>

            <Link
              href="/tentang"
              className="inline-flex min-h-14 items-center justify-center rounded-lg border border-white/60 bg-white/5 px-7 py-4 font-bold text-white transition-colors hover:bg-white/25"
            >
              Tentang Promkes
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
