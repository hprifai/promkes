
import "dotenv/config";

import { prisma } from "../src/lib/prisma";

const services = [
  {
    name: "Cek Kesehatan",
    slug: "cek-kesehatan",
    description:
      "Informasi pemeriksaan kesehatan umum dan layanan pemeriksaan laboratorium di Puskesmas.",
    icon: "heart-pulse",
    sortOrder: 1,
  },
  {
    name: "Kesehatan Ibu dan Anak",
    slug: "kesehatan-ibu-dan-anak",
    description:
      "Informasi pelayanan kesehatan ibu, bayi, balita, dan anak.",
    icon: "baby",
    sortOrder: 2,
  },
  {
    name: "Imunisasi",
    slug: "imunisasi",
    description:
      "Informasi pelayanan imunisasi untuk bayi, anak, dan kelompok sasaran lainnya.",
    icon: "syringe",
    sortOrder: 3,
  },
  {
    name: "Pelayanan Gizi",
    slug: "pelayanan-gizi",
    description:
      "Informasi konsultasi, pemantauan, dan pelayanan perbaikan gizi masyarakat.",
    icon: "apple",
    sortOrder: 4,
  },
  {
    name: "Kesehatan Gigi dan Mulut",
    slug: "kesehatan-gigi-dan-mulut",
    description:
      "Informasi pelayanan pemeriksaan dan perawatan kesehatan gigi dan mulut.",
    icon: "smile",
    sortOrder: 5,
  },
  {
    name: "Pengendalian Penyakit",
    slug: "pengendalian-penyakit",
    description:
      "Informasi pelayanan pencegahan, deteksi, dan pengendalian penyakit.",
    icon: "shield-plus",
    sortOrder: 6,
  },
  {
    name: "Pelayanan Kefarmasian",
    slug: "pelayanan-kefarmasian",
    description:
      "Informasi pelayanan obat, pemberian informasi obat, dan konsultasi kefarmasian.",
    icon: "pill",
    sortOrder: 7,
  },
];

async function main() {
  console.log("Memulai proses seeding layanan Puskesmas...\n");

  for (const service of services) {
    await prisma.puskesmasService.upsert({
      where: {
        slug: service.slug,
      },
      create: {
        ...service,
        isActive: true,
      },
      update: {},
    });

    console.log(`✓ ${service.name}`);
  }

  const total = await prisma.puskesmasService.count({
    where: {
      deletedAt: null,
    },
  });

  console.log(`\nSeeding selesai. Total layanan aktif secara data: ${total}`);
}

main()
  .catch((error) => {
    console.error("Seeding gagal:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
