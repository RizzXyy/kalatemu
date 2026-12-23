import { WHATSAPP_LINK } from "./catalog";

export type PackageTier = "reguler" | "premium" | "eksklusif";

export type PackageItem = {
  id: PackageTier;
  slug: PackageTier;
  name: string;
  price: number;
  priceLabel: string;
  badge?: string;
  shortDesc: string;
  bestFor: string;
  highlights: string[];
  whatsappMessage: string;
};

export type FeatureAvailability = string | boolean;

export type PackageFeature = {
  id: string;
  name: string;
  description: string;
  reguler: FeatureAvailability;
  premium: FeatureAvailability;
  eksklusif: FeatureAvailability;
  differenceNote: string;
};

export type FeatureCategory = {
  id: string;
  name: string;
  description: string;
  features: PackageFeature[];
};

export const packages: PackageItem[] = [
  {
    id: "reguler",
    slug: "reguler",
    name: "Reguler",
    price: 90000,
    priceLabel: "90.000",
    shortDesc: "Pilihan hemat & esensial untuk undangan digital yang rapi, ringan, dan tetap berkesan.",
    bestFor: "Cocok untuk kamu yang butuh undangan praktis dengan fitur inti.",
    highlights: [
      "Template standar esensial",
      "Informasi acara & countdown",
      "Link Google Maps",
      "1 musik default",
      "1x revisi minor",
    ],
    whatsappMessage: `Halo Kala Temu, saya tertarik dengan paket Reguler (Rp90.000). Boleh minta informasi lebih lanjut?`,
  },
  {
    id: "premium",
    slug: "premium",
    name: "Premium",
    price: 180000,
    priceLabel: "180.000",
    badge: "Paling Populer",
    shortDesc: "Paket favorit dengan tampilan lebih kaya, interaksi tamu lengkap, dan pengalaman undangan yang lebih personal.",
    bestFor: "Cocok untuk pasangan yang ingin undangan terasa lebih hidup dan berkesan.",
    highlights: [
      "Semua tema foto & non-foto",
      "Galeri hingga 12 foto",
      "RSVP, ucapan, & love story",
      "Amplop digital & request musik",
      "3x revisi",
    ],
    whatsappMessage: `Halo Kala Temu, saya tertarik dengan paket Premium (Rp180.000). Boleh minta informasi lebih lanjut?`,
  },
  {
    id: "eksklusif",
    slug: "eksklusif",
    name: "Eksklusif",
    price: 350000,
    priceLabel: "350.000",
    badge: "Paling Lengkap",
    shortDesc: "Pengalaman undangan paling personal dengan kustomisasi maksimal, konten lengkap, dan fleksibilitas revisi sampai hari-H.",
    bestFor: "Cocok untuk kamu yang ingin undangan benar-benar custom dan premium dari awal.",
    highlights: [
      "Tema premium + kustomisasi desain",
      "Galeri 25+ foto & video",
      "RSVP lengkap & multi-lokasi",
      "Amplop digital multi + QRIS",
      "Revisi minor fleksibel sampai hari-H",
    ],
    whatsappMessage: `Halo Kala Temu, saya tertarik dengan paket Eksklusif (Rp350.000). Boleh minta informasi lebih lanjut?`,
  },
];

export const featureCategories: FeatureCategory[] = [
  {
    id: "desain-tampilan",
    name: "Desain & Tampilan",
    description: "Tampilan visual undangan yang membentuk kesan pertama tamu.",
    features: [
      {
        id: "pilihan-template",
        name: "Pilihan Template",
        description:
          "Menentukan gaya dasar undanganmu (warna, layout, dan nuansa). Semakin tinggi paket, semakin banyak pilihan tema dan ruang kustomisasi agar undangan terasa sesuai karakter acara.",
        reguler: "Template standar (minimalis / tanpa foto / JPEG dasar)",
        premium: "Semua tema Foto & Non-Foto (Floral, Classic, Modern, dll.)",
        eksklusif: "Semua Tema Premium + opsi kustomisasi desain/palet & tema interaktif",
        differenceNote:
          "Reguler pakai template standar; Premium membuka semua tema; Eksklusif mendapat kustomisasi desain/palet.",
      },
      {
        id: "galeri-foto-video",
        name: "Galeri Foto & Video",
        description:
          "Menampilkan momen foto (dan video) pasangan agar tamu lebih mengenal cerita kalian. Membantu undangan terasa lebih personal dan hangat.",
        reguler: "Tanpa foto / maks. 3 foto",
        premium: "Hingga 12 foto + slider elegan",
        eksklusif: "Hingga 25+ foto teroptimasi + embed video prewedding / YouTube",
        differenceNote:
          "Reguler terbatas (tanpa/3 foto); Premium hingga 12 foto; Eksklusif 25+ foto plus video.",
      },
      {
        id: "love-story",
        name: "Love Story (Cerita Cinta)",
        description:
          "Bagian khusus untuk menceritakan perjalanan hubungan kalian (awal bertemu, lamaran, hingga hari-H). Membuat undangan lebih emosional dan bermakna.",
        reguler: false,
        premium: "Termasuk (maks. 4 momen)",
        eksklusif: "Termasuk (tanpa batas momen + foto per tahap)",
        differenceNote:
          "Tidak ada di Reguler; Premium hingga 4 momen; Eksklusif tanpa batas momen dengan foto per tahap.",
      },
      {
        id: "animasi-transisi",
        name: "Animasi & Transisi",
        description:
          "Efek gerak saat halaman dibuka/di-scroll yang membuat pengalaman membuka undangan terasa hidup dan premium.",
        reguler: "Standar ringan",
        premium: "Scroll animasi halus + efek partikel",
        eksklusif: "Animasi kustom + intro pembuka eksklusif",
        differenceNote:
          "Reguler ringan; Premium lebih halus dengan efek; Eksklusif kustom dengan intro pembuka.",
      },
      {
        id: "revisi-desain",
        name: "Revisi Desain",
        description:
          "Kesempatan untuk memperbaiki data atau tampilan setelah draft diberikan, agar hasil akhir sesuai harapan.",
        reguler: "1x revisi minor (teks/data acara)",
        premium: "3x revisi (teks, foto, urutan section)",
        eksklusif: "Revisi minor fleksibel sampai hari-H",
        differenceNote:
          "Reguler 1x minor; Premium 3x; Eksklusif fleksibel sampai hari-H.",
      },
    ],
  },
  {
    id: "informasi-acara",
    name: "Informasi Acara & Navigasi",
    description: "Memastikan tamu mendapat info acara yang jelas dan mudah menuju lokasi.",
    features: [
      {
        id: "detail-acara-countdown",
        name: "Detail Acara & Hitung Mundur (Countdown)",
        description:
          "Menampilkan tanggal, waktu, susunan acara, dan hitung mundur otomatis agar tamu tidak ketinggalan momen penting.",
        reguler: "1–2 sesi acara + countdown",
        premium: "Multi-sesi + countdown + Simpan ke Kalender",
        eksklusif: "Multi-sesi + countdown + Simpan ke Kalender + rundown/live streaming embed",
        differenceNote:
          "Reguler untuk 1–2 sesi; Premium tambah multi-sesi & simpan kalender; Eksklusif tambah rundown/live streaming.",
      },
      {
        id: "peta-lokasi",
        name: "Peta Lokasi (Google Maps)",
        description:
          "Membantu tamu menemukan lokasi acara dengan cepat lewat tautan/peta interaktif, mengurangi tamu tersasar.",
        reguler: "Tombol link Google Maps",
        premium: "Embed peta interaktif + petunjuk arah",
        eksklusif: "Embed peta multi-lokasi (akad & resepsi berbeda) + navigasi",
        differenceNote:
          "Reguler link tombol; Premium embed interaktif; Eksklusif mendukung multi-lokasi akad & resepsi.",
      },
    ],
  },
  {
    id: "interaksi-tamu",
    name: "Interaksi & Pengelolaan Tamu",
    description: "Fitur untuk menyapa tamu secara personal dan mengelola kehadiran/hadiah dengan mudah.",
    features: [
      {
        id: "custom-nama-tamu",
        name: "Custom Nama Tamu",
        description:
          "Menampilkan nama tamu pada undangan (mis. \"Kepada Bpk/Ibu ...\") sehingga undangan terasa lebih pribadi dan sopan saat dibagikan.",
        reguler: "Nama umum (tanpa personalisasi per tamu)",
        premium: "Custom nama tamu per link",
        eksklusif: "Custom nama tamu per link + daftar tamu personal tanpa batas",
        differenceNote:
          "Reguler nama umum; Premium bisa personal per tamu; Eksklusif untuk daftar tamu personal tanpa batas.",
      },
      {
        id: "rsvp-ucapan",
        name: "RSVP & Buku Tamu / Ucapan",
        description:
          "Tamu bisa konfirmasi kehadiran dan mengirim doa/ucapan. Memudahkan pengantin memantau jumlah tamu dan menyimpan ucapan.",
        reguler: false,
        premium: "RSVP & ucapan tamu (dasbor sederhana)",
        eksklusif: "RSVP lengkap (konfirmasi hadir, jumlah tamu, filter) + buku ucapan",
        differenceNote:
          "Tidak ada di Reguler; Premium RSVP & ucapan dasar; Eksklusif RSVP lengkap dengan filter/detail tamu.",
      },
      {
        id: "amplop-digital",
        name: "Amplop Digital / Hadiah",
        description:
          "Menyediakan info rekening/e-wallet/QRIS untuk tamu yang ingin mengirim hadiah secara digital dengan aman dan praktis.",
        reguler: false,
        premium: "1–2 rekening / e-wallet",
        eksklusif: "Multi rekening / e-wallet + QRIS + konfirmasi hadiah",
        differenceNote:
          "Tidak ada di Reguler; Premium 1–2 rekening; Eksklusif multi rekening/e-wallet plus QRIS.",
      },
      {
        id: "musik-latar",
        name: "Musik Latar",
        description:
          "Musik yang otomatis diputar saat undangan dibuka untuk membangun suasana sesuai tema acara.",
        reguler: "1 musik default",
        premium: "Request 1 musik pilihan",
        eksklusif: "Request musik + pengaturan pengalaman buka undangan",
        differenceNote:
          "Reguler musik default; Premium bisa request 1 lagu; Eksklusif lebih fleksibel dalam pengaturan musik.",
      },
      {
        id: "share-whatsapp",
        name: "Unlimited Share via WhatsApp",
        description:
          "Undangan dapat dibagikan ke tamu sebanyak yang dibutuhkan melalui WhatsApp/tautan tanpa batas kirim.",
        reguler: "Unlimited share (link umum)",
        premium: "Unlimited share + pesan share personal nama tamu",
        eksklusif: "Unlimited share + personalisasi pesan per tamu",
        differenceNote:
          "Semua paket unlimited share; Premium/Eksklusif lebih personal saat dibagikan ke tamu.",
      },
    ],
  },
];

export function getPackageBySlug(slug: string) {
  return packages.find((p) => p.slug === slug);
}

export function formatRupiah(price: number) {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export const WHATSAPP_CONSULT_LINK = WHATSAPP_LINK;
