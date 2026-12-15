
import Link from "next/link";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  HeartPulse,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

const quickLinks = [
  { label: "Beranda", href: "/" },
  { label: "Edukasi Kesehatan", href: "/edukasi" },
  { label: "Program & Kegiatan", href: "/kegiatan" },
  { label: "Layanan Promkes", href: "/layanan-puskesmas" },
];

const operationalHours = [
  { day: "Senin - Kamis", time: "08.00 - 12.00" },
  { day: "Jumat", time: "08.00 - 11.00" },
  { day: "Sabtu", time: "08.00 - 12.00" },
  { day: "Minggu / Tanggal Merah", time: "Libur" },
];

export default function Footer() {
  const phoneNumber = "6285173354448";
  const displayPhone = "+62 851-7335-4448";

  return (
    <footer
      id="kontak-darurat"
      className="bg-primary-dark text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Identitas */}
          <div className="space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-primary">
                <HeartPulse size={28} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-white">
                  PROMKES
                </h2>
                <p className="text-xs font-medium tracking-wider text-green-100">
                  PUSKESMAS
                </p>
              </div>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-green-100">
              Media informasi dan edukasi kesehatan untuk
              meningkatkan pengetahuan serta kesadaran
              masyarakat dalam menjaga kesehatan.
            </p>
          </div>

          {/* Alamat dan Kontak */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-white">
              Alamat & Kontak
            </h3>

            <ul className="space-y-5">
              <li className="flex gap-3">
                <MapPin className="mt-1 shrink-0 text-green-300" size={20} />
                <span className="text-sm leading-6 text-green-100">
                  Jl. Poros Palopo, Desa Larompong,
                  Kecamatan Larompong, Kabupaten Luwu,
                  Sulawesi Selatan.
                </span>
              </li>

              <li className="flex gap-3">
                <Phone className="shrink-0 text-green-300" size={20} />
                <a
                  href={`tel:+${phoneNumber}`}
                  className="text-sm text-green-100 transition-colors hover:text-white"
                >
                  {displayPhone}
                </a>
              </li>

              <li className="flex gap-3">
                <MessageCircle className="shrink-0 text-green-300" size={20} />
                <a
                  href={`https://wa.me/${phoneNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-green-100 transition-colors hover:text-white"
                >
                  Hubungi melalui WhatsApp
                </a>
              </li>

              <li className="flex gap-3">
                <Mail className="shrink-0 text-green-300" size={20} />
                <a
                  href="mailto:labpuskesmaslarompong@gmail.com"
                  className="break-all text-sm text-green-100 transition-colors hover:text-white"
                >
                  labpuskesmaslarompong@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Jam Operasional */}
          <div>
            <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-white">
              <Clock size={20} className="text-green-300" />
              Jam Operasional
            </h3>

            <ul className="space-y-4">
              {operationalHours.map((item) => (
                <li
                  key={item.day}
                  className="flex flex-col gap-1 border-b border-white/10 pb-3 sm:flex-row sm:justify-between"
                >
                  <span className="text-sm text-green-100">
                    {item.day}
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {item.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tautan Cepat */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-white">
              Tautan Cepat
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-sm text-green-100 transition-colors hover:text-white"
                  >
                    <ArrowUpRight size={15} />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-sm text-teal-200">
            <span className="text-teal-200"> Promkes Puskesmas | </span>
             © {new Date().getFullYear()} | ilagaligo Studio |
          </p>

          <p className="text-xs text-teal-200">
            Bersama Masyarakat, Wujudkan Hidup Sehat.
          </p>
        </div>
      </div>
    </footer>
  );
}
