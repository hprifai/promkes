
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Users,
  BookOpenCheck,
} from "lucide-react";

const benefits = [
  "Informasi kesehatan yang mudah dipahami.",
  "Edukasi pencegahan penyakit dan pola hidup sehat.",
  "Informasi kegiatan kesehatan masyarakat.",
  "Dukungan untuk keluarga dan lingkungan sehat.",
  "Layanan cek kesehatan untuk masyarakat berdampak.",
];

export default function AboutSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Visual */}
        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] bg-secondary-light p-8 sm:p-12">
            <div className="mx-auto flex max-w-md flex-col items-center text-center">
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-primary shadow-xl shadow-teal-900/20">
                <HeartHandshake
                  size={58}
                  className="text-white"
                  strokeWidth={1.6}
                />
              </div>

              <h3 className="mt-7 text-2xl font-extrabold text-primary-dark">
                Masyarakat Sehat
              </h3>

              <p className="mt-3 max-w-sm leading-7 text-text-muted">
                Pengetahuan dan kesadaran menjadi langkah
                awal dalam mewujudkan kehidupan yang lebih
                sehat.
              </p>

              <div className="mt-8 grid w-full grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <Users size={28} className="mx-auto text-primary" />
                  <p className="mt-2 text-sm font-bold text-gray-800">
                    Masyarakat
                  </p>
                  <p className="text-xs text-text-muted">
                    Berdaya
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <BookOpenCheck
                    size={28}
                    className="mx-auto text-primary"
                  />
                  <p className="mt-2 text-sm font-bold text-gray-800">
                    Edukasi
                  </p>
                  <p className="text-xs text-text-muted">
                    Berkelanjutan
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -right-3 hidden rounded-2xl bg-primary px-6 py-4 text-white shadow-lg sm:block">
            <p className="text-sm font-semibold text-teal-100">
              Sehat Bersama
            </p>
            <p className="text-xs text-teal-100">
              Mulai dari diri sendiri
            </p>
          </div>
        </div>

        {/* Text */}
        <div>
          <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-sm font-bold text-primary">
            TENTANG PROMKES
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-primary-dark sm:text-4xl">
            Membangun Masyarakat yang Peduli Kesehatan
          </h2>

          <p className="mt-6 leading-8 text-text-muted">
            Promosi Kesehatan merupakan upaya untuk
            meningkatkan kemampuan masyarakat dalam
            menjaga dan meningkatkan kesehatannya.
            Melalui portal ini, masyarakat dapat memperoleh
            informasi, edukasi, dan informasi kegiatan
            kesehatan secara lebih mudah.
          </p>

          <div className="mt-7 space-y-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3">
                <CheckCircle2
                  size={21}
                  className="mt-0.5 shrink-0 text-primary"
                />
                <p className="text-sm leading-6 text-gray-700 sm:text-base">
                  {benefit}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/tentang"
            className="mt-9 inline-flex min-h-14 items-center gap-3 rounded-xl bg-primary px-6 py-4 font-bold text-white transition-colors hover:bg-primary-dark"
          >
            Mengenal Promkes
            <ArrowRight size={19} />
          </Link>
        </div>
      </div>
    </section>
  );
}
