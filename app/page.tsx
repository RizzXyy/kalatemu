import {
  Send,
  UserRoundPen,
  PaintBucket,
  Music,
  Wallet,
  HeartPulse,
  Images,
  Video,
  Contact,
  MessageSquare,
  Church,
  MapPin,
  ArrowUpRight,
  Sparkles,
  Palette,
  Smartphone,
  HandHeart,
  Star,
  Clock,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";
import ThemeToggle from "./theme-toggle";

const whatsapp = "6282-1111-2222"; // Replace with your WhatsApp number
const whatsappLink = `https://wa.me/${whatsapp}`;

const packages = [
  {
    name: "Reguler",
    subtitle: "Simple, Elegant & Functional",
    price: "79.000",
    description:
      "Pilihan tepat untuk kamu yang menginginkan undangan digital sederhana, rapi, dan tetap berkesan.",
    features: [
      "Pilihan template undangan",
      "Informasi acara lengkap",
      "Google Maps & countdown",
      "Musik latar",
      "Galeri foto",
      "1x revisi minor",
    ],
    popular: false,
  },
  {
    name: "Premium",
    subtitle: "Beautiful & Memorable",
    price: "149.000",
    description:
      "Tampilan lebih istimewa dengan sentuhan desain premium untuk momen yang ingin terasa lebih personal.",
    features: [
      "Semua fitur Reguler",
      "Desain premium pilihan",
      "Animasi lebih interaktif",
      "Love story",
      "RSVP & ucapan tamu",
      "Amplop digital",
      "2x revisi",
    ],
    popular: true,
  },
  {
    name: "Exclusive",
    subtitle: "Personal & Extraordinary",
    price: "299.000",
    description:
      "Undangan yang dirancang khusus dari awal, menghadirkan pengalaman paling personal untuk ceritamu.",
    features: [
      "Semua fitur Premium",
      "Custom desain eksklusif",
      "Animasi cinematic",
      "Ilustrasi custom",
      "Personalisasi nama tamu",
      "Prioritas pengerjaan",
      "3x revisi",
    ],
    popular: false,
  },
];

const templates = [
  {
    name: "The Garden Romance",
    category: "Floral",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80&auto=format&fit=crop",
  },
  {
    name: "Eternal Love",
    category: "Classic",
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=900&q=80&auto=format&fit=crop",
  },
  {
    name: "Modern Elegance",
    category: "Modern",
    image:
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=900&q=80&auto=format&fit=crop",
  },
];

const highlights = [
  {
    icon: Palette,
    title: "Elegant Design",
    description: "Desain indah dengan komposisi visual yang rapi dan berkelas.",
  },
  {
    icon: Sparkles,
    title: "Interactive Experience",
    description: "Sentuhan interaktif yang membuat undangan terasa hidup.",
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    description: "Tampil sempurna di ponsel, tablet, maupun desktop.",
  },
  {
    icon: HandHeart,
    title: "Personal Service",
    description: "Pendampingan hangat dari proses awal hingga undangan siap dibagikan.",
  },
];

const invitationFeatures = [
  {
    icon: Send,
    title: "Unlimited Share",
    description: "Bagikan undangan ke tamu sebanyak yang kamu mau tanpa batas.",
  },
  {
    icon: UserRoundPen,
    title: "Custom Nama Tamu",
    description: "Sapa setiap tamu dengan nama yang personal dan spesial.",
  },
  {
    icon: PaintBucket,
    title: "Ubah Warna Tema",
    description: "Sesuaikan palet warna agar selaras dengan konsep acaramu.",
  },
  {
    icon: Music,
    title: "Request Musik",
    description: "Pilih lagu favorit untuk mengiringi momen pembuka undangan.",
  },
  {
    icon: Wallet,
    title: "Amplop Digital",
    description: "Permudah tamu mengirim hadiah melalui amplop digital.",
  },
  {
    icon: HeartPulse,
    title: "Love Story",
    description: "Ceritakan perjalanan cinta kalian dengan cara yang manis.",
  },
  {
    icon: Images,
    title: "Galeri Foto",
    description: "Tampilkan momen-momen terbaik dalam galeri yang elegan.",
  },
  {
    icon: Video,
    title: "Galeri Video",
    description: "Sematkan video prewedding atau momen spesial lainnya.",
  },
  {
    icon: Contact,
    title: "Buku Tamu",
    description: "Catat kehadiran tamu dengan mudah dan tertata rapi.",
  },
  {
    icon: MessageSquare,
    title: "Ucapan & Doa",
    description: "Kumpulkan doa dan pesan hangat dari orang-orang terdekat.",
  },
  {
    icon: Church,
    title: "Ayat & Quotes",
    description: "Lengkapi undangan dengan ayat suci atau kutipan bermakna.",
  },
  {
    icon: MapPin,
    title: "Navigasi Peta",
    description: "Bantu tamu menemukan lokasi acara dengan sekali klik.",
  },
];

const advantages = [
  {
    title: "Desain yang Berkarakter",
    description:
      "Setiap undangan dirancang dengan perhatian pada estetika, detail visual, dan kepribadian momenmu.",
  },
  {
    title: "Fitur Lengkap & Praktis",
    description:
      "Dari galeri, peta, RSVP, hingga amplop digital—semua hadir untuk memudahkanmu dan tamu.",
  },
  {
    title: "Mudah Dibagikan",
    description:
      "Sebarkan undangan melalui WhatsApp dan media sosial dengan tampilan yang tetap cantik.",
  },
  {
    title: "Dukungan yang Hangat",
    description:
      "Kami menemani proses pembuatan undanganmu dengan responsif, ramah, dan penuh perhatian.",
  },
];

const faqs = [
  {
    q: "Bagaimana cara memesan undangan digital?",
    a: "Pilih desain dan paket yang kamu inginkan, lalu hubungi admin Kala Temu melalui WhatsApp. Kami akan memandu langkah-langkahnya dengan mudah.",
  },
  {
    q: "Apakah undangan bisa dibuka di semua perangkat?",
    a: "Ya. Undangan dirancang responsif sehingga tampil optimal di smartphone, tablet, maupun desktop.",
  },
  {
    q: "Berapa lama proses pengerjaan undangan?",
    a: "Waktu pengerjaan menyesuaikan paket dan tingkat kustomisasi. Umumnya 1–3 hari kerja, dan paket Exclusive mendapat prioritas pengerjaan.",
  },
  {
    q: "Apakah bisa request desain sesuai keinginan?",
    a: "Tentu. Kamu bisa berkonsultasi dengan kami untuk kebutuhan desain custom, terutama melalui paket Exclusive.",
  },
];

const categories = [
  "TEMA FOTO",
  "TEMA PREMIUM",
  "TANPA FOTO",
  "NON WEDDING",
  "WED HASHTAG",
  "UNDANGAN JPEG",
];

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <p
        className={`inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.32em] ${
          light ? "text-[#D9C48A]" : "text-[#A68A4E] dark:text-[#D3B06A]"
        }`}
      >
        <span className={`hidden h-px w-8 sm:inline-block ${light ? "bg-[#D9C48A]/60" : "bg-[#C5A059]/60"}`} />
        {eyebrow}
        <span className={`hidden h-px w-8 sm:inline-block ${light ? "bg-[#D9C48A]/60" : "bg-[#C5A059]/60"}`} />
      </p>
      <h2
        className={`mt-4 font-serif text-4xl leading-tight tracking-tight md:text-5xl ${
          light ? "text-[#FAF7F2]" : "text-[#273D2B] dark:text-[#EDF2E8]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 max-w-2xl text-[15px] leading-8 ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-[#D4E0D2]/90" : "text-[#687363] dark:text-[#B7C4B4]"}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default function Home() {
  return (
    <main className="grain relative min-h-screen overflow-x-clip bg-[#FAF7F2] text-[#273D2B] dark:bg-[#18231A] dark:text-[#EDF2E8]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-[#D4E0D2]/60 bg-[#FAF7F2]/92 backdrop-blur-md dark:border-[#3A4D40]/80 dark:bg-[#18231A]/92 lg:backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8 lg:py-4">
          <a href="#" className="group flex items-center gap-3">
            <img
              src="/logo.jpg"
              alt="Logo Kala Temu"
              className="h-11 w-11 rounded-full object-contain"
            />
            <div>
              <p className="font-serif text-2xl font-bold leading-none tracking-tight text-[#273D2B] dark:text-[#EDF2E8]">
                Kala Temu
              </p>
              <p className="mt-1 text-[9px] tracking-[0.28em] text-[#8B8A7E] dark:text-[#9AAB98]">
                DIGITAL INVITATION STUDIO
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-[13px] font-medium text-[#596653] dark:text-[#C3D0C0] lg:flex">
            <a href="#" className="text-[#273D2B] dark:text-[#EDF2E8] transition hover:text-[#C5A059]">Beranda</a>
            <a href="#tentang" className="transition hover:text-[#C5A059]">Tentang</a>
            <a href="#katalog" className="transition hover:text-[#C5A059]">Katalog</a>
            <a href="#harga" className="transition hover:text-[#C5A059]">Paket</a>
            <a href="#fitur" className="transition hover:text-[#C5A059]">Fitur</a>
            <a href="#faq" className="transition hover:text-[#C5A059]">FAQ</a>
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <ThemeToggle />
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="btn-shine hidden items-center gap-2 rounded-full bg-[#273D2B] px-6 py-3 text-sm font-medium text-white shadow-lg shadow-[#273D2B]/10 transition duration-300 hover:-translate-y-0.5 hover:bg-[#3A5640] dark:bg-[#D3B06A] dark:text-[#18231A] dark:hover:bg-[#E3C987] lg:inline-flex"
            >
              Konsultasi Gratis
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <details className="mobile-nav group relative">
              <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-[#D4E0D2] bg-white/80 px-4 py-2.5 text-sm font-medium text-[#273D2B] shadow-sm transition duration-300 active:scale-[0.98] dark:border-[#3A4D40] dark:bg-[#243329] dark:text-[#EDF2E8]">
                <span>Menu</span>
                <span className="text-[#A68A4E] transition-transform duration-300 group-open:rotate-90 dark:text-[#D3B06A]">☰</span>
              </summary>
              <nav className="mobile-nav-panel absolute right-0 top-14 flex w-60 flex-col gap-1 rounded-2xl border border-[#D4E0D2] bg-[#FAF7F2]/98 p-3 text-sm shadow-2xl shadow-[#273D2B]/10 backdrop-blur-md dark:border-[#3A4D40] dark:bg-[#1F2C22]/98 dark:shadow-black/30">
                {[
                  ["Beranda", "#"],
                  ["Tentang", "#tentang"],
                  ["Katalog", "#katalog"],
                  ["Paket", "#harga"],
                  ["Fitur", "#fitur"],
                  ["FAQ", "#faq"],
                ].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    className="rounded-xl px-3 py-2.5 text-[#596653] transition duration-200 hover:bg-[#D4E0D2]/40 hover:text-[#273D2B] active:bg-[#D4E0D2]/50 dark:text-[#C3D0C0] dark:hover:bg-[#2A3A2D] dark:hover:text-[#EDF2E8]"
                  >
                    {label}
                  </a>
                ))}
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#273D2B] px-4 py-3 font-medium text-white transition active:scale-[0.98] dark:bg-[#D3B06A] dark:text-[#18231A]"
                >
                  Konsultasi Gratis <ArrowUpRight size={15} />
                </a>
              </nav>
            </details>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="animate-drift absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#D4E0D2]/70 blur-2xl md:-right-24 md:-top-24 md:h-[520px] md:w-[520px] md:blur-3xl" />
          <div className="absolute -left-16 top-32 h-52 w-52 rounded-full bg-[#E9DFC8]/70 blur-2xl [animation:drift-soft_12s_ease-in-out_infinite_1s] md:-left-20 md:top-40 md:h-[320px] md:w-[320px] md:blur-3xl md:[animation:drift_16s_ease-in-out_infinite_2s]" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4E0D2] to-transparent" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-[#C5A059]/35 bg-white/60 px-4 py-2 text-[11px] font-medium tracking-[0.18em] text-[#8B713D] shadow-sm dark:border-[#D3B06A]/35 dark:bg-[#243329]/80 dark:text-[#E3C987]">
              <Sparkles size={14} className="text-[#C5A059]" />
              YOUR SPECIAL MOMENT, OUR CREATION
            </div>

            <h1 className="animate-fade-up delay-100 mt-7 font-serif text-5xl font-medium leading-[1.08] tracking-tight text-[#273D2B] dark:text-[#EDF2E8] md:text-6xl xl:text-7xl">
              Setiap Momen
              <span className="block">Pantas Dikenang</span>
              <span className="mt-1 block italic text-[#9B895F] dark:text-[#D9C48A]">
                Dengan Indah.
              </span>
            </h1>

            <p className="animate-fade-up delay-200 mt-8 max-w-xl text-base leading-8 text-[#687363] dark:text-[#B7C4B4] md:text-[17px]">
              Hadirkan kisah istimewamu melalui undangan digital yang elegan,
              personal, dan penuh makna. Kala Temu merangkai setiap detail agar
              momen berharga terasa lebih dekat.
            </p>

            <div className="animate-fade-up delay-300 mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#katalog"
                className="btn-shine inline-flex items-center gap-2 rounded-full bg-[#273D2B] px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-[#273D2B]/15 transition duration-300 hover:-translate-y-1 hover:bg-[#3A5640] active:translate-y-0 active:scale-[0.98] dark:bg-[#D3B06A] dark:text-[#18231A] dark:hover:bg-[#E3C987]"
              >
                Jelajahi Desain
                <ArrowUpRight size={16} />
              </a>
              <a
                href="#demo"
                className="group inline-flex items-center gap-2 rounded-full border border-[#273D2B]/25 bg-white/40 px-8 py-4 text-sm font-semibold text-[#273D2B] transition duration-300 hover:border-[#273D2B]/50 hover:bg-[#D4E0D2]/30 active:scale-[0.98] dark:border-[#8FA77F]/45 dark:bg-[#243329]/50 dark:text-[#EDF2E8] dark:hover:border-[#D3B06A]/60 dark:hover:bg-[#2E4135]"
              >
                Lihat Demo
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </div>

            <div className="animate-fade-up delay-400 mt-12 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {templates.map((item) => (
                    <img
                      key={item.name}
                      src={item.image}
                      alt={item.name}
                      className="h-11 w-11 rounded-full border-2 border-[#FAF7F2] object-cover shadow-sm"
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#273D2B] dark:text-[#EDF2E8]">
                    Dibuat dengan sepenuh hati
                  </p>
                  <p className="mt-0.5 text-xs text-[#8B8A7E] dark:text-[#9AAB98]">
                    Untuk setiap cerita yang tak terlupakan
                  </p>
                </div>
              </div>
              <div className="hidden h-10 w-px bg-[#D4E0D2] sm:block" />
              <div className="flex items-center gap-2 text-sm text-[#687363] dark:text-[#B7C4B4]">
                <div className="flex text-[#C5A059]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <span className="font-medium text-[#273D2B] dark:text-[#EDF2E8]">Pelayanan personal</span>
              </div>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div id="demo" className="animate-fade-up delay-200 relative mx-auto w-full max-w-[580px]">
            <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[#D4E0D2]/70 via-[#FAF7F2] to-[#E9DFC8]/60 blur-2xl" />
            <div className="absolute -right-4 -top-4 h-28 w-28 rounded-full border border-[#C5A059]/30" />
            <div className="absolute -bottom-6 -left-6 h-36 w-36 rounded-full border border-[#C5A059]/20" />

            <div className="relative rounded-[2rem] border border-white/80 bg-white/60 dark:bg-[#243329]/80 p-3 shadow-[0_30px_80px_-30px_rgba(39,61,43,0.35)] backdrop-blur-sm">
              <div className="relative overflow-hidden rounded-[1.5rem]">
                <img
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80&auto=format&fit=crop"
                  alt="Momen pernikahan yang hangat dan elegan"
                  className="h-[460px] w-full object-cover md:h-[580px]"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#273D2B]/35 via-transparent to-[#273D2B]/5" />

                <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-[#FAF7F2]/90 dark:bg-[#18231A]/90 px-4 py-2 text-[11px] font-medium tracking-wide text-[#273D2B] dark:text-[#EDF2E8] shadow-md backdrop-blur">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#7A9A7A]" />
                  Crafted with love
                </div>

                <div className="absolute bottom-6 left-1/2 w-[86%] -translate-x-1/2 rounded-2xl border border-[#E7E1D6] dark:border-[#3A4D40] bg-[#FAF7F2]/95 dark:bg-[#1F2C22]/95 p-6 text-center shadow-2xl shadow-[#273D2B]/15 backdrop-blur">
                  <p className="font-serif text-sm italic tracking-wide text-[#8B8A7E] dark:text-[#9AAB98]">
                    The Wedding Of
                  </p>
                  <h2 className="mt-2 font-serif text-3xl italic tracking-wide text-[#273D2B] dark:text-[#EDF2E8] md:text-4xl">
                    Pipit &amp; Gazali
                  </h2>
                  <div className="mx-auto my-4 flex items-center justify-center gap-3">
                    <span className="h-px w-10 bg-[#C5A059]/60" />
                    <span className="text-[#C5A059]">✦</span>
                    <span className="h-px w-10 bg-[#C5A059]/60" />
                  </div>
                  <p className="text-xs tracking-[0.28em] text-[#687363] dark:text-[#B7C4B4]">
                    12 . 01 . 2027
                  </p>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#273D2B] px-7 py-3 text-xs font-semibold tracking-wide text-white transition duration-300 hover:bg-[#3A5640]"
                  >
                    Lihat Contoh Undangan
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              <div className="animate-float-slow absolute -right-2 top-16 hidden w-52 rounded-2xl border border-[#E7E1D6] dark:border-[#3A4D40] bg-[#FAF7F2]/95 dark:bg-[#1F2C22]/95 p-5 shadow-xl shadow-[#273D2B]/10 backdrop-blur md:block lg:-right-10">
                <p className="font-serif text-xl text-[#273D2B] dark:text-[#EDF2E8]">The Details</p>
                <ul className="mt-4 space-y-3 text-[12px] leading-5 text-[#687363] dark:text-[#B7C4B4]">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#C5A059]" />
                    Desain elegan &amp; berkarakter
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#C5A059]" />
                    Fitur interaktif yang lengkap
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#C5A059]" />
                    Personalisasi untuk setiap tamu
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="mx-auto max-w-7xl px-5 py-6 lg:px-8">
        <div className="reveal grid grid-cols-1 gap-4 rounded-3xl border border-[#D4E0D2] dark:border-[#4A6152] bg-white/70 dark:bg-[#202E24] p-6 shadow-[0_10px_40px_-25px_rgba(39,61,43,0.25)] dark:shadow-[0_16px_45px_-28px_rgba(0,0,0,0.5)] backdrop-blur sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="group flex items-start gap-4 rounded-2xl p-2 transition duration-300 hover:bg-[#FAF7F2] dark:hover:bg-[#243329] dark:bg-[#18231A]">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EDF3EA] dark:bg-[#2A3A2D] text-[#7A6A3F] ring-1 ring-[#D4E0D2] transition duration-300 group-hover:bg-[#273D2B] group-hover:text-[#F3E7C6]">
                  <Icon size={22} strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#273D2B] dark:text-[#EDF2E8]">{item.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-6 text-[#7A8576] dark:text-[#AAB7A7]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* INVITATION FEATURES */}
      <section id="fitur" className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-[#E9DFC8]/40 blur-3xl" />
        <div className="reveal relative">
          <SectionHeading
            eyebrow="INVITATION FEATURES"
            title="Fitur Lengkap untuk Momen Spesial"
            description="Semua yang kamu butuhkan untuk menghadirkan undangan digital yang cantik, fungsional, dan mudah dibagikan."
          />
        </div>

        <div className="reveal relative mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {invitationFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group card-lift relative overflow-hidden rounded-2xl border border-[#DCE6D8] dark:border-[#4A6152] bg-white/80 dark:bg-[#223128] p-6 dark:shadow-[0_10px_30px_-20px_rgba(0,0,0,0.45)]"
                style={{ animationDelay: `${index * 40}ms` }}
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#D4E0D2]/0 transition duration-500 group-hover:bg-[#D4E0D2]/50" />
                <div className="relative flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F3F6F1] dark:bg-[#26352A] text-[#6F7F68] ring-1 ring-[#DCE6D8] transition duration-300 group-hover:-translate-y-1 group-hover:bg-[#273D2B] group-hover:text-[#EADCA8] group-hover:ring-[#273D2B]">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#273D2B] dark:text-[#EDF2E8]">{feature.title}</h3>
                    <p className="mt-2 text-[13px] leading-6 text-[#7A8576] dark:text-[#AAB7A7]">
                      {feature.description}
                    </p>
                  </div>
                </div>
                <div className="mt-5 h-px w-full bg-gradient-to-r from-[#C5A059]/40 via-[#D4E0D2] to-transparent opacity-70" />
                <p className="mt-4 text-[11px] font-medium tracking-[0.14em] text-[#A7A79A] dark:text-[#8FA08D] transition duration-300 group-hover:text-[#9B895F] dark:group-hover:text-[#D9C48A]">
                  TERSEDIA DI UNDANGANMU
                </p>
              </div>
            );
          })}
        </div>

        <div className="reveal mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#DCE6D8] dark:border-[#4A6152] bg-[#F6F8F4] dark:bg-[#223128] px-6 py-6 text-center sm:flex-row sm:text-left dark:shadow-[0_10px_30px_-20px_rgba(0,0,0,0.45)]">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#273D2B] text-[#EADCA8] dark:bg-[#D3B06A] dark:text-[#18231A]">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="font-medium text-[#273D2B] dark:text-[#EDF2E8]">Semua fitur dirancang untuk kemudahanmu</p>
              <p className="text-sm text-[#7A8576] dark:text-[#AAB7A7]">Tampilan cantik, pengalaman tamu yang nyaman.</p>
            </div>
          </div>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#273D2B]/20 bg-white px-5 py-3 text-sm font-medium text-[#273D2B] dark:text-[#EDF2E8] transition hover:border-[#273D2B]/40 hover:bg-[#FAF7F2] dark:hover:bg-[#243329] dark:bg-[#18231A]"
          >
            Tanya fitur selengkapnya
            <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

      {/* PRICING */}
      <section id="harga" className="relative border-y border-[#DCE6D8] dark:border-[#4A6152]/70 bg-[#F4F7F2] dark:bg-[#1B2820] py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="reveal">
            <SectionHeading
              eyebrow="OUR PACKAGES"
              title="Pilihan Paket yang Fleksibel"
              description="Setiap cerita punya kebutuhan yang berbeda. Pilih paket yang paling pas untuk mewujudkan undangan impianmu."
            />
          </div>

          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`reveal card-lift relative flex h-full flex-col rounded-3xl border p-8 ${
                  pkg.popular
                    ? "border-[#C5A059]/70 bg-white shadow-[0_25px_70px_-30px_rgba(39,61,43,0.35)] dark:border-[#D3B06A]/60 dark:bg-[#24362A] dark:shadow-[0_25px_70px_-30px_rgba(0,0,0,0.45)]"
                    : "border-[#D7E2D2] bg-[#FBFCFA] shadow-[0_10px_35px_-25px_rgba(39,61,43,0.2)] dark:border-[#4A6152] dark:bg-[#223128] dark:shadow-[0_16px_45px_-28px_rgba(0,0,0,0.55)]"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-8 inline-flex items-center gap-2 rounded-full bg-[#273D2B] px-5 py-2 text-[10px] font-semibold tracking-[0.2em] text-white shadow-lg dark:bg-[#D3B06A] dark:text-[#18231A]">
                    <Star size={12} className="text-[#EADCA8] dark:text-[#18231A]" fill="currentColor" />
                    PALING DIMINATI
                  </div>
                )}

                <p className="text-[11px] font-semibold tracking-[0.24em] text-[#A68A4E] dark:text-[#D3B06A]">
                  KALA TEMU COLLECTION
                </p>
                <h3 className="mt-5 font-serif text-3xl text-[#273D2B] dark:text-[#EDF2E8]">{pkg.name}</h3>
                <p className="mt-2 text-sm text-[#8B8A7E] dark:text-[#9AAB98]">{pkg.subtitle}</p>

                <div className="mt-8 flex items-end gap-2">
                  <p className="font-serif text-4xl font-medium text-[#273D2B] dark:text-[#EDF2E8]">
                    <span className="mr-1 font-sans text-lg font-medium text-[#7A8576] dark:text-[#AAB7A7]">Rp</span>
                    {pkg.price}
                  </p>
                  <span className="mb-1.5 text-sm text-[#8B8A7E] dark:text-[#9AAB98]">/ undangan</span>
                </div>

                <p className="mt-5 min-h-[72px] text-sm leading-7 text-[#687363] dark:text-[#B7C4B4]">
                  {pkg.description}
                </p>

                <div className="my-7 h-px bg-gradient-to-r from-[#C5A059]/50 via-[#D4E0D2] to-transparent dark:via-[#5A6D5E]" />

                <p className="mb-5 text-sm font-semibold text-[#273D2B] dark:text-[#EDF2E8]">Yang kamu dapatkan</p>
                <ul className="flex-1 space-y-4">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-[#596653] dark:text-[#D3DDD0]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EDF3EA] text-[#6F8A62] ring-1 ring-[#D4E0D2] dark:bg-[#314437] dark:text-[#CFE0A8] dark:ring-[#5E7A63]">
                        <svg viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3">
                          <path fillRule="evenodd" d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3-3a1 1 0 111.42-1.42l2.29 2.3 6.79-6.8a1 1 0 011.42 0z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <span className="leading-6">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`${whatsappLink}?text=${encodeURIComponent(`Halo Kala Temu, saya tertarik dengan paket ${pkg.name}. Boleh minta informasi lebih lanjut?`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-9 inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-semibold transition duration-300 ${
                    pkg.popular
                      ? "btn-shine bg-[#273D2B] text-white shadow-lg shadow-[#273D2B]/15 hover:-translate-y-0.5 hover:bg-[#3A5640] dark:bg-[#D3B06A] dark:text-[#18231A] dark:hover:bg-[#E3C987]"
                      : "border border-[#273D2B]/25 text-[#273D2B] hover:bg-[#273D2B] hover:text-white dark:border-[#8FA77F]/55 dark:text-[#EDF2E8] dark:hover:bg-[#D3B06A] dark:hover:text-[#18231A] dark:hover:border-[#D3B06A]"
                  }`}
                >
                  Pilih Paket {pkg.name}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            ))}
          </div>

          <p className="reveal mt-10 text-center text-sm text-[#7A8576] dark:text-[#AAB7A7]">
            Butuh paket custom? <a href={whatsappLink} target="_blank" rel="noreferrer" className="font-medium text-[#273D2B] dark:text-[#EDF2E8] underline decoration-[#C5A059] underline-offset-4">Konsultasikan dengan kami</a>.
          </p>
        </div>
      </section>

      {/* CATALOG */}
      <section id="katalog" className="py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="DESIGN COLLECTION"
              title="Sebuah Cerita di Setiap Desain"
              description="Pilih gaya yang paling mewakili ceritamu. Setiap template dirancang dengan nuansa yang hangat dan berkesan."
              align="left"
            />
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 self-start rounded-full border border-[#D4E0D2] dark:border-[#4A6152] bg-white/70 dark:bg-[#1F2C22]/85 px-5 py-3 text-sm font-semibold text-[#273D2B] dark:text-[#EDF2E8] transition hover:border-[#C5A059]/50 hover:bg-white dark:hover:bg-[#2A3A2D] md:self-auto"
            >
              Lihat semua desain
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="reveal mt-12">
            <div className="mb-6 flex items-center justify-between gap-4">
              <p className="font-serif text-2xl text-[#273D2B] dark:text-[#EDF2E8]">Jelajahi Berdasarkan Gaya</p>
              <span className="hidden h-px flex-1 bg-gradient-to-r from-[#D4E0D2] to-transparent sm:block" />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {categories.map((category, index) => (
                <button
                  key={category}
                  type="button"
                  className={`group relative overflow-hidden rounded-xl px-4 py-4 text-center text-[11px] font-bold tracking-[0.14em] transition duration-300 hover:-translate-y-1 hover:shadow-lg ${
                    index === 1
                      ? "bg-[#273D2B] text-[#F3EBDD] shadow-md shadow-[#273D2B]/10 dark:bg-[#D3B06A] dark:text-[#18231A]"
                      : "border border-[#DCE6D8] dark:border-[#4A6152] bg-white/80 dark:bg-[#1F2C22]/90 text-[#596653] dark:text-[#C3D0C0] hover:border-[#C5A059]/40 hover:text-[#273D2B] dark:hover:text-[#EDF2E8]"
                  }`}
                >
                  <span className="relative z-10">{category}</span>
                  {index !== 1 && (
                    <span className="absolute inset-0 bg-gradient-to-br from-[#F6F8F4] to-[#EDF3EA] opacity-0 transition duration-300 group-hover:opacity-100 dark:from-[#243329] dark:to-[#2A3A2D]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div id="katalog-list" className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {templates.map((template) => (
              <article
                key={template.name}
                className="reveal template-card group overflow-hidden rounded-3xl border border-[#DCE6D8] bg-white/70 shadow-[0_10px_40px_-30px_rgba(39,61,43,0.35)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_70px_-35px_rgba(39,61,43,0.4)] active:scale-[0.99] dark:border-[#4A6152] dark:bg-[#223128] dark:shadow-[0_16px_45px_-28px_rgba(0,0,0,0.5)]"
              >
                <div className="relative h-[420px] overflow-hidden">
                  <img
                    src={template.image}
                    alt={template.name}
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#273D2B]/55 via-[#273D2B]/10 to-transparent opacity-80" />
                  <span className="absolute left-5 top-5 rounded-full bg-[#FAF7F2]/95 px-4 py-2 text-[11px] font-medium tracking-[0.16em] text-[#273D2B] shadow-sm backdrop-blur dark:bg-[#1F2C22]/95 dark:text-[#EDF2E8]">
                    {template.category}
                  </span>
                  <div className="template-overlay absolute bottom-5 left-5 right-5 flex translate-y-3 items-end justify-between gap-4 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="max-w-[220px] text-sm leading-6 text-[#F6F3EC]">
                      Sentuhan desain {template.category.toLowerCase()} yang hangat dan timeless.
                    </p>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2] text-[#273D2B] shadow-sm dark:bg-[#18231A] dark:text-[#EDF2E8]">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 p-6">
                  <div>
                    <p className="text-[11px] tracking-[0.2em] text-[#A68A4E] dark:text-[#D3B06A]">WEDDING INVITATION</p>
                    <h3 className="mt-2 font-serif text-2xl text-[#273D2B] dark:text-[#EDF2E8]">{template.name}</h3>
                  </div>
                  <a
                    href={`${whatsappLink}?text=${encodeURIComponent(`Halo Kala Temu, saya tertarik dengan desain ${template.name}.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Tanya desain ${template.name}`}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D4E0D2] text-[#273D2B] transition duration-300 hover:border-[#273D2B] hover:bg-[#273D2B] hover:text-white active:scale-95 dark:border-[#4A6152] dark:text-[#EDF2E8]"
                  >
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section id="keunggulan" className="border-y border-[#DCE6D8] dark:border-[#4A6152]/70 bg-white/50 py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="reveal lg:col-span-4">
              <SectionHeading
                eyebrow="WHY KALA TEMU"
                title="Lebih dari Sekadar Undangan"
                description="Kami percaya setiap momen punya cerita yang layak disampaikan dengan cara yang indah, hangat, dan berkesan."
                align="left"
              />
              <div className="mt-10 flex items-center gap-4 rounded-2xl border border-[#DCE6D8] dark:border-[#4A6152] bg-[#FAF7F2] dark:bg-[#223128] p-5 dark:shadow-[0_10px_30px_-20px_rgba(0,0,0,0.45)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#273D2B] text-[#EADCA8] dark:bg-[#D3B06A] dark:text-[#18231A]">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="font-medium text-[#273D2B] dark:text-[#EDF2E8]">Proses mudah &amp; nyaman</p>
                  <p className="mt-1 text-sm leading-6 text-[#7A8576] dark:text-[#AAB7A7]">Dari konsultasi sampai undangan siap dibagikan.</p>
                </div>
              </div>
            </div>

            <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
              {advantages.map((item, index) => (
                <div key={item.title} className="reveal group border-t border-[#D7C9A3] dark:border-[#5A4D35] pt-6">
                  <div className="flex items-start gap-5">
                    <span className="font-serif text-4xl italic leading-none text-[#C5A059]/70 transition duration-300 group-hover:text-[#C5A059]">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl leading-snug text-[#273D2B] dark:text-[#EDF2E8]">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-[#7A8576] dark:text-[#AAB7A7]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="tentang" className="px-5 py-24 lg:px-8">
        <div className="reveal relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#273D2B] px-8 py-16 text-center text-[#FAF7F2] shadow-[0_30px_80px_-40px_rgba(39,61,43,0.7)] md:px-16 md:py-20">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-16 -top-20 h-72 w-72 rounded-full border border-[#C5A059]/20" />
            <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full border border-[#C5A059]/20" />
            <div className="absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 rounded-full bg-[#C5A059]/10 blur-3xl" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C5A059]/50 to-transparent" />
          </div>

          <div className="relative mx-auto max-w-3xl">
            <p className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.35em] text-[#D9C48A]">
              <span className="h-px w-8 bg-[#D9C48A]/50" />
              LET&apos;S CREATE SOMETHING BEAUTIFUL
              <span className="h-px w-8 bg-[#D9C48A]/50" />
            </p>
            <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight md:text-6xl">
              Ceritamu Layak Mendapat
              <span className="mt-2 block italic text-[#DCE8D6]">
                Undangan yang Luar Biasa.
              </span>
            </h2>
            <p className="mx-auto mt-7 max-w-2xl text-[15px] leading-8 text-[#D4E0D2]/90">
              Mari wujudkan undangan impianmu bersama Kala Temu. Setiap detail
              kami rancang dengan hati, agar menjadi bagian dari kenangan yang
              tak terlupakan.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="btn-shine inline-flex items-center gap-2 rounded-full bg-[#FAF7F2] px-9 py-4 text-sm font-semibold text-[#273D2B] transition duration-300 hover:-translate-y-1 hover:bg-white active:scale-[0.98]"
              >
                Mulai Konsultasi
                <ArrowUpRight size={16} />
              </a>
              <a
                href="#katalog"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/30 px-9 py-4 text-sm font-semibold text-[#FAF7F2] transition duration-300 hover:bg-white/10 active:scale-[0.98]"
              >
                Lihat Koleksi
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-[#D4E0D2]/80">
              <span className="inline-flex items-center gap-2"><MessageCircle size={16} className="text-[#D9C48A]" />Respon ramah &amp; cepat</span>
              <span className="inline-flex items-center gap-2"><HandHeart size={16} className="text-[#D9C48A]" />Dibuat dengan sepenuh hati</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-5 pb-24 lg:px-8">
        <div className="reveal">
          <SectionHeading
            eyebrow="NEED TO KNOW"
            title="Pertanyaan yang Sering Diajukan"
            description="Beberapa hal yang mungkin ingin kamu ketahui sebelum memesan undangan di Kala Temu."
          />
        </div>

        <div className="reveal mt-12 space-y-4">
          {faqs.map((item, index) => (
            <details
              key={item.q}
              className="faq-item group rounded-2xl border border-[#DCE6D8] dark:border-[#4A6152] bg-white/75 p-1 transition duration-300 hover:border-[#CFCFB8] open:border-[#C5A059]/40 open:bg-white open:shadow-[0_10px_30px_-20px_rgba(39,61,43,0.25)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-5 font-medium text-[#273D2B] dark:text-[#EDF2E8]">
                <span className="flex items-start gap-4">
                  <span className="mt-0.5 font-serif text-sm text-[#A68A4E] dark:text-[#D3B06A]">0{index + 1}</span>
                  <span className="text-[15px] leading-7">{item.q}</span>
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4E0D2] dark:border-[#5E7667] bg-[#FAF7F2] dark:bg-[#2A3A2D] text-lg text-[#A68A4E] dark:text-[#D3B06A] transition duration-300 group-open:rotate-45 group-open:border-[#C5A059]/40 group-open:bg-[#273D2B] dark:group-open:bg-[#D3B06A] group-open:text-[#F3EBDD] dark:group-open:text-[#18231A]">
                  +
                </span>
              </summary>
              <div className="faq-answer">
                <div>
                  <p className="px-5 pb-6 pl-[3.75rem] pr-8 text-sm leading-7 text-[#7A8576] dark:text-[#AAB7A7]">
                    {item.a}
                  </p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#D4E0D2] dark:border-[#4A6152] bg-[#F2EFE8] dark:bg-[#162019]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A059]/50 bg-white/70 dark:bg-[#1F2C22]/85 text-[#273D2B] dark:text-[#EDF2E8]">
                <span className="font-serif text-2xl leading-none">K</span>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold leading-none tracking-tight text-[#273D2B] dark:text-[#EDF2E8]">Kala Temu.</p>
                <p className="mt-1 text-[9px] tracking-[0.28em] text-[#8B8A7E] dark:text-[#9AAB98]">DIGITAL INVITATION STUDIO</p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-8 text-[#687363] dark:text-[#B7C4B4]">
              Menghadirkan undangan digital yang elegan, personal, dan penuh makna.
              Karena setiap pertemuan punya cerita yang layak dikenang dengan indah.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#D4E0D2] dark:border-[#4A6152] bg-white/60 dark:bg-[#243329]/80 px-4 py-2 text-xs text-[#687363] dark:text-[#B7C4B4]">
              <span className="h-2 w-2 rounded-full bg-[#7A9A7A]" />
              Tersedia untuk konsultasi via WhatsApp
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-[#273D2B] dark:text-[#EDF2E8]">Jelajahi</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-[#687363] dark:text-[#B7C4B4]">
              <a href="#tentang" className="transition hover:text-[#C5A059]">Tentang Kami</a>
              <a href="#katalog" className="transition hover:text-[#C5A059]">Katalog Desain</a>
              <a href="#harga" className="transition hover:text-[#C5A059]">Paket Harga</a>
              <a href="#fitur" className="transition hover:text-[#C5A059]">Fitur Undangan</a>
              <a href="#faq" className="transition hover:text-[#C5A059]">FAQ</a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-[#273D2B] dark:text-[#EDF2E8]">Hubungi Kami</h3>
            <p className="mt-5 text-sm leading-7 text-[#687363] dark:text-[#B7C4B4]">
              Punya rencana membuat undangan digital? Mari bicarakan ide indahmu bersama kami.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#273D2B] px-5 py-3 text-sm font-medium text-white transition duration-300 hover:bg-[#3A5640] dark:bg-[#D3B06A] dark:text-[#18231A] dark:hover:bg-[#E3C987]"
            >
              <MessageCircle size={16} />
              Chat WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-[#D4E0D2] dark:border-[#3A4D40]">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 pb-24 text-xs text-[#8B8A7E] dark:text-[#9AAB98] sm:flex-row sm:pb-6 lg:px-8">
            <p>&copy; 2026 Kala Temu. All Rights Reserved.</p>
            <p className="tracking-wide">Crafted with care for every special moment.</p>
          </div>
        </div>
      </footer>
      {/* FLOATING WHATSAPP */}
      <div
        style={{
          position: "fixed",
          right: "1.25rem",
          bottom: "max(1.25rem, env(safe-area-inset-bottom))",
          zIndex: 9999,
        }}
      >
        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          aria-label="Hubungi kami via WhatsApp"
          className="btn-shine inline-flex items-center gap-3 rounded-full bg-[#273D2B] px-5 py-3.5 text-sm font-medium text-white shadow-[0_18px_40px_-15px_rgba(39,61,43,0.6)] ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:bg-[#3A5640] dark:bg-[#D3B06A] dark:text-[#18231A] dark:hover:bg-[#E3C987]"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9FD3A8] opacity-75 dark:bg-[#1F5A36]" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#BCE2C2] dark:bg-[#1F5A36]" />
          </span>
          <MessageCircle size={18} />
          <span className="hidden sm:inline">Hubungi Kami</span>
        </a>
      </div>

      <script
        dangerouslySetInnerHTML={{
          __html: `
(() => {
  try {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = Array.from(document.querySelectorAll('.reveal'));
    if (reduce) {
      items.forEach(el => el.classList.add('is-visible'));
    } else {
      const groups = new Map();
      for (const el of items) {
        const p = el.parentElement; if (!p) continue;
        const arr = groups.get(p) || []; arr.push(el); groups.set(p, arr);
      }
      for (const arr of groups.values()) {
        if (arr.length < 2) continue;
        arr.forEach((el, i) => { if (!el.style.getPropertyValue('--reveal-delay')) el.style.setProperty('--reveal-delay', Math.min(i, 6) * 70 + 'ms'); });
      }
      const vh = window.innerHeight || 800;
      for (const el of items) {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.96 && r.bottom > 0) el.classList.add('is-visible');
      }
      if (!('IntersectionObserver' in window)) {
        items.forEach(el => el.classList.add('is-visible'));
      } else {
        const io = new IntersectionObserver((entries) => {
          for (const e of entries) {
            if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
          }
        }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
        items.forEach(el => { if (!el.classList.contains('is-visible')) io.observe(el); });
      }
    }

    const nav = document.querySelector('.mobile-nav');
    if (nav) {
      nav.querySelectorAll('a[href]').forEach(a => {
        a.addEventListener('click', () => nav.removeAttribute('open'));
      });
      document.addEventListener('click', (e) => {
        if (nav.hasAttribute('open') && !nav.contains(e.target)) nav.removeAttribute('open');
      });
    }
  } catch (e) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
  }
})();`,
        }}
      />
    </main>
  );
}
