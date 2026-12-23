import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Minus, MessageCircle, Star } from "lucide-react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { WHATSAPP_LINK } from "@/data/catalog";
import { featureCategories, packages } from "@/data/packages";

export const metadata: Metadata = {
  title: "Paket & Fitur Undangan | Kala Temu",
  description:
    "Bandingkan paket Reguler, Premium, dan Eksklusif Kala Temu. Lihat penjelasan lengkap setiap fitur dan perbedaannya.",
};

function ValueCell({ value }: { value: string | boolean }) {
  if (value === false) {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-[#8B8A7E] dark:text-[#A8B8A5]">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F0EFEB] text-[#9A9A8E] dark:bg-[#2A3A2D] dark:text-[#8FA096]">
          <Minus size={12} />
        </span>
        <span>Tidak termasuk</span>
      </span>
    );
  }
  if (value === true) {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-[#596653] dark:text-[#D3DDD0]">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#EDF3EA] text-[#6F8A62] ring-1 ring-[#D4E0D2] dark:bg-[#314437] dark:text-[#CFE0A8] dark:ring-[#5E7A63]">
          <Check size={12} />
        </span>
        <span>Termasuk</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-start gap-2 text-sm leading-7 text-[#596653] dark:text-[#D3DDD0]">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EDF3EA] text-[#6F8A62] ring-1 ring-[#D4E0D2] dark:bg-[#314437] dark:text-[#CFE0A8] dark:ring-[#5E7A63]">
        <Check size={12} />
      </span>
      <span>{value}</span>
    </span>
  );
}

export default function PaketPage() {
  return (
    <main className="grain relative min-h-screen overflow-x-clip bg-[#FAF7F2] text-[#273D2B] dark:bg-[#18231A] dark:text-[#EDF2E8]">
      <SiteHeader active="paket" />

      <section className="border-b border-[#DCE6D8] bg-[#F7F4EE] py-16 dark:border-[#3A4D40]/60 dark:bg-[#141D17] lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.32em] text-[#A68A4E] dark:text-[#D4B68F]">
            <span className="hidden h-px w-8 bg-[#C5A059]/60 dark:bg-[#D4B68F]/60 sm:inline-block" />
            PAKET & FITUR
            <span className="hidden h-px w-8 bg-[#C5A059]/60 dark:bg-[#D4B68F]/60 sm:inline-block" />
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight tracking-tight text-[#273D2B] dark:text-[#F4F1EA] md:text-5xl">
            Pilih Paket yang Paling Pas untuk Ceritamu
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-8 text-[#687363] dark:text-[#CBD2CC]">
            Setiap paket dirancang dengan kebutuhan yang berbeda. Lihat penjelasan lengkap tiap fitur di bawah agar kamu bisa memilih dengan yakin.
          </p>
        </div>
      </section>

      {/* PACKAGE CARDS */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-7 lg:grid-cols-3">
            {packages.map((pkg) => {
              const featured = pkg.slug === "premium";
              return (
                <div
                  key={pkg.id}
                  className={`card-lift relative flex h-full flex-col rounded-3xl border p-8 ${
                    featured
                      ? "border-[#C5A059]/70 bg-white shadow-[0_25px_70px_-30px_rgba(39,61,43,0.35)] dark:border-[#D3B06A]/60 dark:bg-[#24362A] dark:shadow-[0_25px_70px_-30px_rgba(0,0,0,0.45)]"
                      : "border-[#D7E2D2] bg-[#FBFCFA] shadow-[0_10px_35px_-25px_rgba(39,61,43,0.2)] dark:border-[#4A6152] dark:bg-[#223128] dark:shadow-[0_16px_45px_-28px_rgba(0,0,0,0.55)]"
                  }`}
                >
                  {pkg.badge && (
                    <div className="absolute -top-4 left-8 inline-flex items-center gap-2 rounded-full bg-[#273D2B] px-5 py-2 text-[10px] font-semibold tracking-[0.2em] text-white shadow-lg dark:bg-[#D3B06A] dark:text-[#18231A]">
                      <Star size={12} className="text-[#EADCA8] dark:text-[#18231A]" fill="currentColor" />
                      {pkg.badge.toUpperCase()}
                    </div>
                  )}
                  <p className="text-[11px] font-semibold tracking-[0.24em] text-[#A68A4E] dark:text-[#D3B06A]">KALA TEMU COLLECTION</p>
                  <h2 className="mt-5 font-serif text-3xl text-[#273D2B] dark:text-[#EDF2E8]">{pkg.name}</h2>
                  <p className="mt-2 text-sm text-[#8B8A7E] dark:text-[#A8B8A5]">{pkg.bestFor}</p>
                  <div className="mt-8 flex items-end gap-2">
                    <p className="font-serif text-4xl font-medium text-[#273D2B] dark:text-[#EDF2E8]">
                      <span className="mr-1 font-sans text-lg font-medium text-[#7A8576] dark:text-[#CBD2CC]">Rp</span>
                      {pkg.priceLabel}
                    </p>
                    <span className="mb-1.5 text-sm text-[#8B8A7E] dark:text-[#A8B8A5]">/ undangan</span>
                  </div>
                  <p className="mt-5 text-sm leading-7 text-[#687363] dark:text-[#CBD2CC]">{pkg.shortDesc}</p>
                  <div className="my-7 h-px bg-gradient-to-r from-[#C5A059]/50 via-[#D4E0D2] to-transparent dark:via-[#5A6D5E]" />
                  <ul className="flex-1 space-y-3">
                    {pkg.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-[#596653] dark:text-[#D3DDD0]">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EDF3EA] text-[#6F8A62] ring-1 ring-[#D4E0D2] dark:bg-[#314437] dark:text-[#CFE0A8] dark:ring-[#5E7A63]">
                          <Check size={12} />
                        </span>
                        <span className="leading-6">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`${WHATSAPP_LINK}?text=${encodeURIComponent(pkg.whatsappMessage)}`}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-semibold transition duration-300 ${
                      featured
                        ? "btn-shine bg-[#273D2B] text-white shadow-lg shadow-[#273D2B]/15 hover:-translate-y-0.5 hover:bg-[#3A5640] dark:bg-[#D3B06A] dark:text-[#18231A] dark:hover:bg-[#E3C987]"
                        : "border border-[#273D2B]/25 text-[#273D2B] hover:bg-[#273D2B] hover:text-white dark:border-[#8FA77F]/55 dark:text-[#EDF2E8] dark:hover:bg-[#D3B06A] dark:hover:text-[#18231A] dark:hover:border-[#D3B06A]"
                    }`}
                  >
                    Pilih Paket {pkg.name}
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURE COMPARISON */}
      <section className="border-t border-[#DCE6D8] bg-white/50 py-20 dark:border-[#3A4D40]/60 dark:bg-[#141D17]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.32em] text-[#A68A4E] dark:text-[#D4B68F]">PERBANDINGAN FITUR LENGKAP</p>
            <h2 className="mt-4 font-serif text-3xl tracking-tight text-[#273D2B] dark:text-[#F4F1EA] md:text-4xl">
              Penjelasan Fitur & Perbedaan Tiap Paket
            </h2>
            <p className="mt-4 text-[15px] leading-8 text-[#687363] dark:text-[#CBD2CC]">
              Biar tidak bingung, berikut fungsi setiap fitur dan apa yang kamu dapatkan di paket Reguler, Premium, dan Eksklusif.
            </p>
          </div>

          <div className="mt-12 space-y-10">
            {featureCategories.map((category) => (
              <div key={category.id} className="overflow-hidden rounded-3xl border border-[#DCE6D8] bg-[#FAF7F2] dark:border-[#4A6152] dark:bg-[#1B2820]">
                <div className="border-b border-[#DCE6D8] bg-[#F3F0E8] px-6 py-6 dark:border-[#4A6152] dark:bg-[#1F2D24] sm:px-8">
                  <h3 className="font-serif text-2xl text-[#273D2B] dark:text-[#F4F1EA]">{category.name}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#687363] dark:text-[#CBD2CC]">{category.description}</p>
                </div>

                <div className="divide-y divide-[#E3EADF] dark:divide-[#3A4D40]">
                  {category.features.map((feature) => (
                    <div key={feature.id} className="px-6 py-7 sm:px-8">
                      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
                        <div className="lg:col-span-4">
                          <h4 className="text-base font-semibold text-[#273D2B] dark:text-[#EDF2E8]">{feature.name}</h4>
                          <p className="mt-3 text-sm leading-7 text-[#687363] dark:text-[#CBD2CC]">{feature.description}</p>
                          <div className="mt-4 rounded-2xl border border-[#DCE6D8] bg-white/70 px-4 py-3 dark:border-[#4A6152] dark:bg-[#243329]">
                            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#A68A4E] dark:text-[#D4B68F]">PERBEDAAN UTAMA</p>
                            <p className="mt-2 text-sm leading-7 text-[#596653] dark:text-[#D3DDD0]">{feature.differenceNote}</p>
                          </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
                          <div className="rounded-2xl border border-[#DCE6D8] bg-white/70 p-5 dark:border-[#4A6152] dark:bg-[#223128]">
                            <p className="text-[11px] font-bold tracking-[0.18em] text-[#8B8A7E] dark:text-[#A8B8A5]">REGULER</p>
                            <p className="mt-1 text-sm font-medium text-[#273D2B] dark:text-[#EDF2E8]">Rp90.000</p>
                            <div className="mt-4"><ValueCell value={feature.reguler} /></div>
                          </div>
                          <div className="rounded-2xl border border-[#C5A059]/35 bg-[#FBF8F1] p-5 dark:border-[#D3B06A]/35 dark:bg-[#24362A]">
                            <p className="text-[11px] font-bold tracking-[0.18em] text-[#A68A4E] dark:text-[#D4B68F]">PREMIUM</p>
                            <p className="mt-1 text-sm font-medium text-[#273D2B] dark:text-[#EDF2E8]">Rp180.000</p>
                            <div className="mt-4"><ValueCell value={feature.premium} /></div>
                          </div>
                          <div className="rounded-2xl border border-[#DCE6D8] bg-white/70 p-5 dark:border-[#4A6152] dark:bg-[#223128]">
                            <p className="text-[11px] font-bold tracking-[0.18em] text-[#8B8A7E] dark:text-[#A8B8A5]">EKSKLUSIF</p>
                            <p className="mt-1 text-sm font-medium text-[#273D2B] dark:text-[#EDF2E8]">Rp350.000</p>
                            <div className="mt-4"><ValueCell value={feature.eksklusif} /></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#DCE6D8] bg-[#F3F0E8] p-7 dark:border-[#4A6152] dark:bg-[#1F2D24] sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="font-serif text-2xl text-[#273D2B] dark:text-[#F4F1EA]">Masih ragu pilih paket?</h3>
              <p className="mt-2 text-sm leading-7 text-[#687363] dark:text-[#CBD2CC]">Ceritakan kebutuhanmu, kami bantu rekomendasikan paket yang paling pas.</p>
            </div>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="btn-shine inline-flex items-center gap-2 rounded-full bg-[#273D2B] px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#3A5640] dark:bg-[#D3B06A] dark:text-[#18231A] dark:hover:bg-[#E3C987]"
            >
              <MessageCircle size={18} />
              Konsultasi via WhatsApp
            </a>
          </div>

          <p className="mt-8 text-center text-sm text-[#687363] dark:text-[#CBD2CC]">
            <Link href="/katalog" className="font-medium text-[#273D2B] underline decoration-[#C5A059] underline-offset-4 dark:text-[#EDF2E8]">Lihat katalog desain</Link> untuk memilih tema yang cocok dengan paketmu.
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
