
import Link from "next/link";
import { ArrowDown, HeartPulse, ShieldCheck } from "lucide-react";
import Reveal from "../animations/Reveal";

export default function ServiceHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#134E4A] via-[#0F766E] to-[#0D9488]">
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-teal-300/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-2 lg:py-24">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-teal-50">
            <HeartPulse size={17} />
            Pelayanan Kesehatan Masyarakat
          </div>

          <Reveal>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Layanan Puskesmas
              <span className="mt-2 block text-teal-200">
                Untuk Kesehatan Anda
              </span>
            </h1>
          </Reveal>

          <p className="mt-6 max-w-xl text-base leading-8 text-teal-50/90 sm:text-lg">
            Temukan informasi berbagai layanan kesehatan yang tersedia
            di Puskesmas. Kami hadir untuk membantu masyarakat mendapatkan
            pelayanan kesehatan yang mudah dan berkualitas.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#daftar-layanan"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#0F766E] shadow-lg transition hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Lihat Layanan
              <ArrowDown size={18} />
            </Link>

            <Link
              href="#alat-bantu-kesehatan"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Alat Bantu Kesehatan
            </Link>
          </div>
        </div>

        <div className="hidden lg:flex lg:justify-end">
          <div className="relative flex aspect-square w-full max-w-md items-center justify-center rounded-[2.5rem] border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-sm">
            <div className="absolute inset-5 rounded-[2rem] border border-white/10" />

            <div className="relative flex h-64 w-64 items-center justify-center rounded-full bg-white/10">
              <div className="flex h-44 w-44 items-center justify-center rounded-full bg-white shadow-xl">
                <HeartPulse
                  size={100}
                  strokeWidth={1.5}
                  className="text-[#0F766E]"
                />
              </div>
            </div>

            <div className="absolute bottom-8 left-8 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E]">
                <ShieldCheck size={23} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">
                  Pelayanan Kesehatan
                </p>
                <p className="text-xs text-gray-500">
                  Untuk seluruh masyarakat
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
