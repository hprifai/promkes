
export type ActivityCategory =
  | "Posyandu"
  | "Penyuluhan"
  | "Pemeriksaan"
  | "Kegiatan Puskesmas";

export type ActivityStatus =
  | "Akan Datang"
  | "Terlaksana"
  | "Dibatalkan";

export type Activity = {
  id: number;
  slug: string;
  title: string;
  category: ActivityCategory;
  date: string; // Format: YYYY-MM-DD
  startTime: string;
  endTime: string;
  location: string;
  description: string;
  status: ActivityStatus;

  // Isi dengan path foto setelah file dokumentasi tersedia di folder public.
  documentation: string[];
};

export const activities: Activity[] = [
  {
    id: 1,
    slug: "posyandu-balita",
    title: "Posyandu Balita",
    category: "Posyandu",
    date: "2026-11-21",
    startTime: "08:00",
    endTime: "11:00",
    location: "Posyandu Desa Larompong",
    description:
      "Pelayanan kesehatan balita meliputi penimbangan berat badan, pengukuran tinggi badan, imunisasi, dan pemantauan tumbuh kembang anak.",
    status: "Akan Datang",
    documentation: [
      "/images/kegiatan/coming-soon.jpg",
    ],
  },
  {
    id: 2,
    slug: "penyuluhan-gizi-seimbang",
    title: "Penyuluhan Gizi Seimbang",
    category: "Penyuluhan",
    date: "2026-11-24",
    startTime: "09:00",
    endTime: "11:00",
    location: "Aula Puskesmas Larompong",
    description:
      "Edukasi masyarakat mengenai pentingnya pola makan bergizi seimbang untuk menjaga kesehatan keluarga.",
    status: "Akan Datang",
    documentation: [
      "/images/kegiatan/coming-soon.jpg",
    ],
  },
  {
    id: 3,
    slug: "pemeriksaan-tekanan-darah",
    title: "Pemeriksaan Tekanan Darah",
    category: "Pemeriksaan",
    date: "2026-11-26",
    startTime: "08:00",
    endTime: "12:00",
    location: "Puskesmas Larompong",
    description:
      "Pemeriksaan tekanan darah sebagai upaya deteksi dini hipertensi dan pencegahan penyakit tidak menular.",
    status: "Akan Datang",
    documentation: [
      "/images/kegiatan/coming-soon.jpg",
    ],
  },
  {
    id: 4,
    slug: "posyandu-lansia",
    title: "Posyandu Lansia",
    category: "Posyandu",
    date: "2026-11-28",
    startTime: "08:00",
    endTime: "11:00",
    location: "Posyandu Desa Larompong",
    description:
      "Pelayanan kesehatan bagi lansia meliputi pemeriksaan kesehatan, pemantauan tekanan darah, dan konsultasi kesehatan.",
    status: "Akan Datang",
    documentation: [
      "/images/kegiatan/coming-soon.jpg",
    ],
  },
  {
    id: 5,
    slug: "edukasi-perilaku-hidup-bersih-dan-sehat",
    title: "Edukasi Perilaku Hidup Bersih dan Sehat",
    category: "Penyuluhan",
    date: "2026-12-03",
    startTime: "09:00",
    endTime: "11:00",
    location: "SD Negeri Larompong",
    description:
      "Edukasi PHBS kepada siswa mengenai kebiasaan mencuci tangan, menjaga kebersihan lingkungan, dan menerapkan pola hidup sehat.",
    status: "Akan Datang",
    documentation: [
      "/images/kegiatan/coming-soon.jpg",
    ],
  },
  {
    id: 6,
    slug: "posyandu-ibu-dan-anak",
    title: "Posyandu Ibu dan Anak",
    category: "Posyandu",
    date: "2026-12-05",
    startTime: "08:00",
    endTime: "11:00",
    location: "Posyandu Desa Larompong",
    description:
      "Pelayanan kesehatan ibu dan anak meliputi pemantauan kesehatan ibu hamil, pemeriksaan balita, dan konsultasi gizi.",
    status: "Akan Datang",
    documentation: [
      "/images/kegiatan/coming-soon.jpg",
    ],
  },
  {
    id: 7,
    slug: "pemeriksaan-kesehatan-masyarakat",
    title: "Pemeriksaan Kesehatan Masyarakat",
    category: "Pemeriksaan",
    date: "2026-12-10",
    startTime: "08:00",
    endTime: "12:00",
    location: "Kantor Desa Larompong",
    description:
      "Kegiatan pemeriksaan kesehatan masyarakat meliputi pemeriksaan tekanan darah, berat badan, dan konsultasi kesehatan.",
    status: "Akan Datang",
    documentation: [
      "/images/kegiatan/coming-soon.jpg",
    ],
  },
  {
    id: 8,
    slug: "kampanye-hidup-sehat",
    title: "Kampanye Hidup Sehat",
    category: "Kegiatan Puskesmas",
    date: "2026-12-15",
    startTime: "08:00",
    endTime: "11:00",
    location: "Lapangan Kecamatan Larompong",
    description:
      "Kampanye peningkatan kesadaran masyarakat tentang pentingnya aktivitas fisik, konsumsi makanan sehat, dan pencegahan penyakit.",
    status: "Akan Datang",
    documentation: [
      "/images/kegiatan/coming-soon.jpg",
    ],
  },
  {
    id: 9,
    slug: "penyuluhan-pencegahan-dbd",
    title: "Penyuluhan Pencegahan DBD",
    category: "Penyuluhan",
    date: "2026-11-10",
    startTime: "09:00",
    endTime: "11:00",
    location: "Aula Desa Larompong",
    description:
      "Penyuluhan pencegahan demam berdarah melalui pemberantasan sarang nyamuk dan penerapan 3M Plus.",
    status: "Terlaksana",
    documentation: [
      "/images/kegiatan/posyandu-balita-1.jpg",
      "/images/kegiatan/posyandu-balita-2.jpg",
      "/images/kegiatan/posyandu-balita-3.jpg",
    ],
  },
  {
    id: 10,
    slug: "pemeriksaan-kesehatan-gratis",
    title: "Pemeriksaan Kesehatan Gratis",
    category: "Pemeriksaan",
    date: "2026-11-12",
    startTime: "08:00",
    endTime: "12:00",
    location: "Balai Desa Larompong",
    description:
      "Kegiatan pemeriksaan kesehatan gratis yang dibatalkan karena adanya perubahan jadwal pelayanan.",
    status: "Dibatalkan",
    documentation: [
      "/images/kegiatan/dibatalkan.jpg",
    ],
  },
];
