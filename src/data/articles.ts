
export type ArticleCategory =
  | "Gizi"
  | "KIA"
  | "PTM"
  | "Imunisasi"
  | "Umum";

export type Article = {
  slug: string;
  title: string;
  category: ArticleCategory;
  date: string;
  image: string;
  excerpt: string;
  readTime: number;
  author: string;
  content: string[];
  popular?: boolean;
};

export const articles: Article[] = [
  // 1. GIZI
  {
    slug: "gizi-seimbang",
    title: "Pentingnya Menerapkan Gizi Seimbang Setiap Hari",
    category: "Gizi",
    date: "20 November 2026",
    image: "/images/articles/gizi-seimbang.jpg",
    excerpt:
      "Kenali prinsip gizi seimbang dan cara sederhana memenuhi kebutuhan nutrisi keluarga untuk mendukung hidup sehat.",
    readTime: 5,
    author: "Tim Promosi Kesehatan",
    popular: true,
    content: [
      "Gizi seimbang merupakan susunan pangan sehari-hari yang mengandung zat gizi dalam jenis dan jumlah yang sesuai dengan kebutuhan tubuh. Penerapan pola makan bergizi seimbang menjadi salah satu langkah penting untuk menjaga kesehatan.",
      "Biasakan mengonsumsi makanan yang beragam, termasuk makanan pokok, lauk pauk, sayuran, dan buah-buahan. Perhatikan juga kebersihan makanan serta kebutuhan air putih setiap hari.",
      "Selain memperhatikan makanan, aktivitas fisik secara rutin dan menjaga berat badan ideal juga merupakan bagian dari perilaku hidup sehat.",
      "Mulailah menerapkan kebiasaan makan sehat dari lingkungan keluarga. Perubahan kecil yang dilakukan secara konsisten dapat membantu menjaga kesehatan dalam jangka panjang.",
    ],
  },

  // 2. KIA
  {
    slug: "pemeriksaan-kehamilan",
    title: "Pentingnya Pemeriksaan Kehamilan Secara Rutin",
    category: "KIA",
    date: "18 November 2026",
    image: "/images/articles/kesehatan-ibu.jpg",
    excerpt:
      "Pemeriksaan kehamilan membantu memantau kondisi ibu dan janin serta mendeteksi risiko sejak dini.",
    readTime: 4,
    author: "Tim Promosi Kesehatan",
    popular: true,
    content: [
      "Pemeriksaan kehamilan merupakan bagian penting dalam menjaga kesehatan ibu dan janin selama masa kehamilan.",
      "Melalui pemeriksaan rutin, tenaga kesehatan dapat memantau perkembangan kehamilan, kondisi kesehatan ibu, serta mendeteksi kemungkinan masalah kesehatan lebih awal.",
      "Ibu hamil dianjurkan mengikuti jadwal pemeriksaan kehamilan sesuai arahan tenaga kesehatan. Jangan ragu untuk berkonsultasi apabila mengalami keluhan atau perubahan kondisi selama kehamilan.",
      "Dukungan keluarga, pemenuhan gizi, istirahat yang cukup, dan pemeriksaan teratur membantu ibu menjalani masa kehamilan dengan lebih baik.",
    ],
  },

  // 3. IMUNISASI
  {
    slug: "imunisasi-anak",
    title: "Lengkapi Imunisasi Dasar untuk Anak",
    category: "Imunisasi",
    date: "15 November 2026",
    image: "/images/articles/imunisasi.jpg",
    excerpt:
      "Imunisasi membantu melindungi anak dari berbagai penyakit yang dapat dicegah dengan vaksin.",
    readTime: 3,
    author: "Tim Promosi Kesehatan",
    popular: true,
    content: [
      "Imunisasi merupakan upaya untuk membentuk kekebalan tubuh terhadap penyakit tertentu melalui pemberian vaksin.",
      "Pemberian imunisasi sesuai jadwal membantu melindungi anak dari penyakit yang dapat menyebabkan komplikasi serius.",
      "Orang tua perlu memantau jadwal imunisasi anak melalui buku Kesehatan Ibu dan Anak (KIA) atau berkonsultasi dengan petugas kesehatan.",
      "Apabila terdapat imunisasi yang terlewat, orang tua sebaiknya berkonsultasi dengan tenaga kesehatan untuk mendapatkan arahan mengenai jadwal imunisasi selanjutnya.",
    ],
  },

  // 4. PTM
  {
    slug: "mengenal-hipertensi",
    title: "Mengenal Hipertensi dan Cara Mencegahnya",
    category: "PTM",
    date: "12 November 2026",
    image: "/images/articles/hipertensi.jpg",
    excerpt:
      "Kenali faktor risiko hipertensi dan pentingnya pemeriksaan tekanan darah secara berkala.",
    readTime: 5,
    author: "Tim Promosi Kesehatan",
    popular: true,
    content: [
      "Hipertensi atau tekanan darah tinggi merupakan kondisi ketika tekanan darah berada di atas batas normal secara menetap. Kondisi ini sering kali tidak menimbulkan gejala sehingga pemeriksaan tekanan darah sangat penting.",
      "Beberapa faktor yang dapat meningkatkan risiko hipertensi antara lain konsumsi garam berlebihan, kurang aktivitas fisik, merokok, berat badan berlebih, serta faktor keturunan.",
      "Pencegahan dapat dilakukan dengan menerapkan pola makan sehat, membatasi konsumsi garam, melakukan aktivitas fisik, tidak merokok, dan memeriksakan tekanan darah secara berkala.",
      "Jika memiliki tekanan darah tinggi, konsultasikan dengan tenaga kesehatan dan ikuti anjuran pengobatan yang diberikan.",
    ],
  },

  // 5. UMUM
  {
    slug: "aktivitas-fisik-keluarga",
    title: "Biasakan Aktivitas Fisik Bersama Keluarga",
    category: "Umum",
    date: "10 November 2026",
    image: "/images/articles/aktivitas-fisik.jpg",
    excerpt:
      "Aktivitas fisik bersama keluarga dapat menjadi kebiasaan menyenangkan untuk menjaga kebugaran.",
    readTime: 3,
    author: "Tim Promosi Kesehatan",
    content: [
      "Aktivitas fisik merupakan salah satu bagian penting dalam menjaga kesehatan tubuh. Kebiasaan bergerak secara teratur membantu meningkatkan kebugaran dan mendukung kesehatan secara menyeluruh.",
      "Kegiatan sederhana seperti berjalan kaki, bersepeda, berkebun, atau bermain bersama anak dapat menjadi pilihan aktivitas fisik keluarga.",
      "Pilih kegiatan yang sesuai dengan usia dan kondisi kesehatan setiap anggota keluarga. Lakukan secara bertahap dan konsisten.",
      "Jadikan aktivitas fisik sebagai kebiasaan bersama agar seluruh anggota keluarga lebih termotivasi menjalani gaya hidup aktif.",
    ],
  },

  // 6. GIZI
  {
    slug: "manfaat-konsumsi-buah-sayur",
    title: "Manfaat Mengonsumsi Buah dan Sayur Setiap Hari",
    category: "Gizi",
    date: "8 November 2026",
    image: "/images/articles/buah-sayur.jpg",
    excerpt:
      "Buah dan sayur menyediakan serat, vitamin, mineral, serta berbagai zat gizi yang dibutuhkan tubuh.",
    readTime: 4,
    author: "Tim Promosi Kesehatan",
    popular: true,
    content: [
      "Buah dan sayur merupakan bagian penting dari pola makan bergizi seimbang. Keduanya menyediakan berbagai vitamin, mineral, serat, dan zat gizi lain yang dibutuhkan tubuh.",
      "Mengonsumsi buah dan sayur dengan variasi warna dapat membantu memenuhi kebutuhan berbagai zat gizi.",
      "Pilih buah dan sayur yang segar, cuci dengan air mengalir sebelum dikonsumsi, dan olah dengan cara yang menjaga kualitas gizinya.",
      "Biasakan menyediakan buah dan sayur dalam menu keluarga setiap hari.",
    ],
  },

  // 7. KIA
  {
    slug: "asi-eksklusif",
    title: "Pentingnya Pemberian ASI Eksklusif bagi Bayi",
    category: "KIA",
    date: "6 November 2026",
    image: "/images/articles/asi-eksklusif.jpg",
    excerpt:
      "ASI memberikan nutrisi penting bagi bayi dan mendukung pertumbuhan serta perkembangannya.",
    readTime: 4,
    author: "Tim Promosi Kesehatan",
    content: [
      "Air Susu Ibu (ASI) merupakan sumber nutrisi utama bagi bayi pada awal kehidupannya. ASI mengandung zat gizi dan komponen perlindungan yang mendukung kesehatan bayi.",
      "ASI eksklusif dianjurkan diberikan selama enam bulan pertama kehidupan bayi, tanpa tambahan makanan atau minuman lain, kecuali obat, vitamin, atau mineral sesuai anjuran tenaga kesehatan.",
      "Dukungan keluarga dan lingkungan sangat penting agar ibu dapat memberikan ASI dengan nyaman.",
      "Jika ibu mengalami kesulitan menyusui, konsultasikan dengan bidan atau tenaga kesehatan untuk memperoleh pendampingan.",
    ],
  },

  // 8. IMUNISASI
  {
    slug: "manfaat-imunisasi",
    title: "Mengapa Imunisasi Penting untuk Perlindungan Anak?",
    category: "Imunisasi",
    date: "5 November 2026",
    image: "/images/articles/manfaat-imunisasi.jpg",
    excerpt:
      "Imunisasi merupakan salah satu upaya penting untuk melindungi anak dari penyakit menular.",
    readTime: 4,
    author: "Tim Promosi Kesehatan",
    content: [
      "Imunisasi membantu sistem kekebalan tubuh mengenali dan melawan penyebab penyakit tertentu.",
      "Dengan mendapatkan imunisasi sesuai jadwal, anak memperoleh perlindungan terhadap berbagai penyakit yang dapat dicegah melalui vaksinasi.",
      "Orang tua dapat memanfaatkan layanan imunisasi di Puskesmas maupun fasilitas pelayanan kesehatan lainnya.",
      "Simpan catatan imunisasi anak dan konsultasikan kepada petugas kesehatan apabila ada jadwal yang belum terpenuhi.",
    ],
  },

  // 9. PTM
  {
    slug: "cegah-diabetes-sejak-dini",
    title: "Cegah Diabetes dengan Menerapkan Pola Hidup Sehat",
    category: "PTM",
    date: "4 November 2026",
    image: "/images/articles/diabetes.jpg",
    excerpt:
      "Pola makan sehat, aktivitas fisik, dan pemeriksaan kesehatan membantu mengurangi risiko diabetes tipe 2.",
    readTime: 5,
    author: "Tim Promosi Kesehatan",
    popular: true,
    content: [
      "Diabetes merupakan penyakit kronis yang ditandai dengan tingginya kadar gula darah. Diabetes tipe 2 berkaitan dengan berbagai faktor, termasuk pola hidup dan faktor keturunan.",
      "Menerapkan pola makan bergizi seimbang, menjaga aktivitas fisik, dan mempertahankan berat badan yang sehat dapat membantu mengurangi risiko diabetes tipe 2.",
      "Pemeriksaan gula darah penting dilakukan sesuai kebutuhan dan anjuran tenaga kesehatan, terutama bagi orang yang memiliki faktor risiko.",
      "Apabila memiliki keluhan atau faktor risiko diabetes, konsultasikan kondisi kesehatan kepada tenaga kesehatan.",
    ],
  },

  // 10. UMUM
  {
    slug: "pentingnya-cuci-tangan",
    title: "Cuci Tangan Pakai Sabun untuk Mencegah Penyakit",
    category: "Umum",
    date: "3 November 2026",
    image: "/images/articles/cuci-tangan.jpg",
    excerpt:
      "Kebiasaan mencuci tangan dengan sabun membantu mengurangi penyebaran kuman penyebab penyakit.",
    readTime: 3,
    author: "Tim Promosi Kesehatan",
    content: [
      "Tangan dapat menjadi media perpindahan kuman dari satu permukaan ke permukaan lainnya. Oleh karena itu, menjaga kebersihan tangan merupakan kebiasaan penting untuk mencegah penyakit.",
      "Cuci tangan menggunakan sabun dan air mengalir, terutama sebelum makan, setelah menggunakan toilet, setelah batuk atau bersin, serta setelah beraktivitas di luar rumah.",
      "Pastikan seluruh bagian tangan dibersihkan, termasuk telapak, punggung tangan, sela-sela jari, dan ujung jari.",
      "Ajarkan kebiasaan mencuci tangan kepada anak sejak dini agar menjadi bagian dari kehidupan sehari-hari.",
    ],
  },

  // 11. GIZI
  {
    slug: "batasi-gula-garam-lemak",
    title: "Bijak Mengonsumsi Gula, Garam, dan Lemak",
    category: "Gizi",
    date: "2 November 2026",
    image: "/images/articles/gula-garam-lemak.jpg",
    excerpt:
      "Memperhatikan konsumsi gula, garam, dan lemak merupakan bagian dari pola makan yang lebih sehat.",
    readTime: 4,
    author: "Tim Promosi Kesehatan",
    content: [
      "Gula, garam, dan lemak dibutuhkan tubuh dalam jumlah tertentu. Namun, konsumsi berlebihan dapat meningkatkan risiko berbagai masalah kesehatan.",
      "Biasakan membaca label informasi nilai gizi pada kemasan makanan dan minuman sebelum membeli.",
      "Kurangi kebiasaan mengonsumsi minuman manis, makanan tinggi garam, serta makanan yang mengandung lemak berlebihan.",
      "Pilih makanan segar dan olahan rumah yang lebih mudah dikendalikan kandungan gula, garam, dan lemaknya.",
    ],
  },

  // 12. KIA
  {
    slug: "kesehatan-ibu-setelah-melahirkan",
    title: "Menjaga Kesehatan Ibu Setelah Melahirkan",
    category: "KIA",
    date: "1 November 2026",
    image: "/images/articles/ibu-nifas.jpg",
    excerpt:
      "Masa setelah melahirkan membutuhkan perhatian terhadap pemulihan fisik dan kesehatan ibu.",
    readTime: 4,
    author: "Tim Promosi Kesehatan",
    content: [
      "Masa setelah melahirkan merupakan periode penting bagi ibu untuk memulihkan kondisi tubuh sekaligus menyesuaikan diri dengan perawatan bayi.",
      "Ibu perlu mendapatkan istirahat yang cukup, makanan bergizi, dukungan keluarga, serta pemeriksaan nifas sesuai jadwal yang dianjurkan.",
      "Perhatikan tanda bahaya setelah melahirkan, seperti perdarahan banyak, demam, sakit kepala berat, atau keluhan lain yang mengkhawatirkan. Segera cari pertolongan medis apabila mengalaminya.",
      "Jangan ragu meminta bantuan tenaga kesehatan apabila mengalami kesulitan dalam pemulihan maupun menyusui.",
    ],
  },

  // 13. PTM
  {
    slug: "berhenti-merokok",
    title: "Berhenti Merokok untuk Hidup Lebih Sehat",
    category: "PTM",
    date: "30 Oktober 2026",
    image: "/images/articles/berhenti-merokok.jpg",
    excerpt:
      "Menghentikan kebiasaan merokok memberikan manfaat bagi kesehatan diri sendiri dan orang di sekitar.",
    readTime: 4,
    author: "Tim Promosi Kesehatan",
    content: [
      "Merokok dapat meningkatkan risiko berbagai penyakit, termasuk penyakit jantung, gangguan paru-paru, dan kanker.",
      "Asap rokok juga dapat membahayakan orang lain, terutama anak-anak, ibu hamil, dan anggota keluarga yang tidak merokok.",
      "Berhenti merokok merupakan langkah penting untuk memperbaiki kesehatan. Mulailah dengan menetapkan niat, mengenali pemicu keinginan merokok, dan mencari dukungan.",
      "Konsultasikan dengan tenaga kesehatan apabila membutuhkan bantuan untuk berhenti merokok.",
    ],
  },

  // 14. UMUM
  {
    slug: "jaga-kebersihan-lingkungan",
    title: "Menjaga Kebersihan Lingkungan Dimulai dari Rumah",
    category: "Umum",
    date: "28 Oktober 2026",
    image: "/images/articles/kebersihan-lingkungan.jpg",
    excerpt:
      "Lingkungan rumah yang bersih membantu menciptakan tempat tinggal yang nyaman dan mendukung kesehatan keluarga.",
    readTime: 3,
    author: "Tim Promosi Kesehatan",
    content: [
      "Lingkungan yang bersih dan sehat merupakan salah satu faktor penting dalam mendukung kualitas hidup masyarakat.",
      "Mulailah dengan membuang sampah pada tempatnya, membersihkan saluran air, menjaga kebersihan kamar mandi, serta memastikan tempat penampungan air tidak menjadi tempat berkembang biak nyamuk.",
      "Libatkan seluruh anggota keluarga dalam menjaga kebersihan rumah dan lingkungan sekitar.",
      "Kegiatan kerja bakti dan gotong royong juga dapat memperkuat kepedulian masyarakat terhadap lingkungan yang sehat.",
    ],
  },

  // 15. UMUM
  {
    slug: "pentingnya-pemeriksaan-kesehatan",
    title: "Pentingnya Pemeriksaan Kesehatan Secara Berkala",
    category: "Umum",
    date: "25 Oktober 2026",
    image: "/images/articles/pemeriksaan-kesehatan.jpg",
    excerpt:
      "Pemeriksaan kesehatan membantu mengenali kondisi tubuh dan mendeteksi faktor risiko penyakit lebih awal.",
    readTime: 4,
    author: "Tim Promosi Kesehatan",
    popular: true,
    content: [
      "Pemeriksaan kesehatan secara berkala merupakan salah satu langkah untuk mengetahui kondisi kesehatan dan mengenali faktor risiko penyakit.",
      "Jenis pemeriksaan yang diperlukan dapat berbeda berdasarkan usia, kondisi kesehatan, riwayat keluarga, dan faktor risiko masing-masing orang.",
      "Manfaatkan layanan pemeriksaan kesehatan yang tersedia di Puskesmas dan konsultasikan hasil pemeriksaan kepada tenaga kesehatan.",
      "Jangan menunggu munculnya keluhan untuk mulai memperhatikan kesehatan. Biasakan melakukan pemeriksaan sesuai kebutuhan dan anjuran tenaga kesehatan.",
    ],
  },
];
