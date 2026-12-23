import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle } from "lucide-react";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import PreviewPane from "./PreviewPane";
import {
  WHATSAPP_LINK,
  catalogCategories,
  getCategoryLabel,
  getTemplateBySlug,
  templates,
} from "@/data/catalog";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) return { title: "Desain Tidak Ditemukan | Kala Temu" };
  const categoryLabel = getCategoryLabel(template.categorySlug);
  return {
    title: `${template.name} | Katalog Kala Temu`,
    description: `${template.name} — desain undangan ${categoryLabel} gaya ${template.styleTag}. ${template.description}`,
  };
}

export default async function TemplateDetailPage({ params }: Props) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) notFound();

  const categoryLabel = getCategoryLabel(template.categorySlug);
  const category = catalogCategories.find((c) => c.slug === template.categorySlug);
  const others = templates.filter(
    (t) => t.categorySlug === template.categorySlug && t.slug !== template.slug,
  );

  const waText = `Halo Kala Temu, saya tertarik dengan desain "${template.name}" (${categoryLabel}). Boleh minta info lebih lanjut?`;
  const waHref = `${WHATSAPP_LINK}?text=${encodeURIComponent(waText)}`;

  return (
    <main className="grain relative min-h-screen overflow-x-clip bg-[#FAF7F2] text-[#273D2B] dark:bg-[#18231A] dark:text-[#EDF2E8]">
      <SiteHeader active="katalog" />

      <section className="border-b border-[#DCE6D8] bg-[#F7F4EE] py-10 dark:border-[#3A4D40]/60 dark:bg-[#141D17] lg:py-14">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-[#687363] dark:text-[#CBD2CC]">
            <Link href="/" className="transition hover:text-[#C5A059]">Beranda</Link>
            <span className="text-[#A8B8A5]">/</span>
            <Link href="/katalog" className="transition hover:text-[#C5A059]">Katalog</Link>
            <span className="text-[#A8B8A5]">/</span>
            <Link href={`/katalog?kategori=${template.categorySlug}`} className="transition hover:text-[#C5A059]">
              {categoryLabel}
            </Link>
            <span className="text-[#A8B8A5]">/</span>
            <span className="font-medium text-[#273D2B] dark:text-[#EDF2E8]">{template.name}</span>
          </nav>

          <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.32em] text-[#A68A4E] dark:text-[#D4B68F]">
                <span className="hidden h-px w-8 bg-[#C5A059]/60 dark:bg-[#D4B68F]/60 sm:inline-block" />
                {categoryLabel}
                <span className="hidden h-px w-8 bg-[#C5A059]/60 dark:bg-[#D4B68F]/60 sm:inline-block" />
              </p>
              <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-[#273D2B] dark:text-[#F4F1EA] md:text-5xl">
                {template.name}
              </h1>
              <p className="mt-4 max-w-2xl text-[15px] leading-8 text-[#687363] dark:text-[#CBD2CC]">
                {template.description}
              </p>
            </div>
            <Link
              href={category ? `/katalog?kategori=${category.slug}` : "/katalog"}
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#D4E0D2] bg-white/70 px-5 py-3 text-sm font-semibold text-[#273D2B] transition hover:border-[#C5A059]/50 hover:bg-white dark:border-[#4A6152] dark:bg-[#1F2C22]/85 dark:text-[#EDF2E8] dark:hover:bg-[#2A3A2D]"
            >
              <ArrowLeft size={16} />
              Kembali ke kategori
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="lg:col-span-7">
            <PreviewPane name={template.name} thumbnail={template.thumbnail} demoUrl={template.demoUrl} />
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#DCE6D8] bg-white/75 p-7 shadow-[0_10px_40px_-30px_rgba(39,61,43,0.25)] dark:border-[#4A6152] dark:bg-[#1F2D24] dark:shadow-[0_16px_45px_-28px_rgba(0,0,0,0.5)] sm:p-8">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-[#F4EFE3] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#8B713D] dark:bg-[#2A3A2D] dark:text-[#D4B68F]">
                  {template.styleTag}
                </span>
                <span className="rounded-full border border-[#D4E0D2] bg-white/70 px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#596653] dark:border-[#4A6152] dark:bg-[#243329] dark:text-[#CBD2CC]">
                  {categoryLabel}
                </span>
              </div>

              <p className="mt-6 text-[11px] font-semibold tracking-[0.24em] text-[#A68A4E] dark:text-[#D4B68F]">{template.typeLabel}</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-[#273D2B] dark:text-[#F4F1EA]">{template.name}</h2>
              <p className="mt-4 text-sm leading-7 text-[#687363] dark:text-[#CBD2CC]">{template.description}</p>

              <div className="mt-7 rounded-2xl border border-[#DCE6D8] bg-[#FAF7F2] p-5 dark:border-[#4A6152] dark:bg-[#18231A]">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8B8A7E] dark:text-[#A8B8A5]">HARGA / PAKET</p>
                <div className="mt-2 flex items-end gap-2">
                  <span className="font-serif text-3xl text-[#273D2B] dark:text-[#F4F1EA]">Rp {template.price}</span>
                </div>
                <p className="mt-2 text-sm text-[#687363] dark:text-[#CBD2CC]">
                  Termasuk dalam paket <span className="font-semibold text-[#273D2B] dark:text-[#EDF2E8]">{template.packageTier}</span>. Harga dapat menyesuaikan kebutuhan custom.
                </p>
              </div>

              <div className="mt-7">
                <p className="text-sm font-semibold text-[#273D2B] dark:text-[#EDF2E8]">Fitur yang termasuk</p>
                <ul className="mt-4 space-y-3">
                  {template.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm leading-7 text-[#687363] dark:text-[#CBD2CC]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E9EFE6] text-[#5E7A63] dark:bg-[#2A3A2D] dark:text-[#D4B68F]">
                        <Check size={12} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-[#273D2B] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#273D2B]/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#3A5640] dark:bg-[#D3B06A] dark:text-[#18231A] dark:hover:bg-[#E3C987]"
                >
                  <MessageCircle size={18} />
                  Pesan Desain Ini via WhatsApp
                </a>
                <p className="text-center text-xs leading-6 text-[#8B8A7E] dark:text-[#A8B8A5]">
                  Pesan otomatis akan menyertakan nama tema &amp; kategori.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#DCE6D8] py-16 dark:border-[#3A4D40]/60">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.32em] text-[#A68A4E] dark:text-[#D4B68F]">DESAIN LAINNYA</p>
              <h2 className="mt-3 font-serif text-3xl tracking-tight text-[#273D2B] dark:text-[#F4F1EA] md:text-4xl">
                Dalam Kategori {categoryLabel}
              </h2>
            </div>
            <Link
              href="/katalog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#273D2B] underline decoration-[#C5A059] underline-offset-4 dark:text-[#EDF2E8]"
            >
              Lihat semua desain
              <ArrowUpRight size={15} />
            </Link>
          </div>

          {others.length > 0 ? (
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  href={`/katalog/${item.slug}`}
                  className="template-card group block overflow-hidden rounded-3xl border border-[#DCE6D8] bg-white/70 shadow-[0_10px_40px_-30px_rgba(39,61,43,0.35)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_70px_-35px_rgba(39,61,43,0.4)] dark:border-[#4A6152] dark:bg-[#223128]"
                >
                  <div className="relative h-[320px] overflow-hidden">
                    <img src={item.thumbnail} alt={item.name} className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105" loading="lazy" decoding="async" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#273D2B]/55 via-[#273D2B]/10 to-transparent opacity-80" />
                    <span className="absolute left-5 top-5 rounded-full bg-[#FAF7F2]/95 px-4 py-2 text-[11px] font-medium tracking-[0.16em] text-[#273D2B] shadow-sm backdrop-blur dark:bg-[#1F2C22]/95 dark:text-[#EDF2E8]">
                      {item.styleTag}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 p-6">
                    <div>
                      <p className="text-[11px] tracking-[0.2em] text-[#A68A4E] dark:text-[#D3B06A]">{item.typeLabel}</p>
                      <h3 className="mt-2 font-serif text-2xl text-[#273D2B] dark:text-[#EDF2E8]">{item.name}</h3>
                    </div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D4E0D2] text-[#273D2B] transition duration-300 group-hover:border-[#273D2B] group-hover:bg-[#273D2B] group-hover:text-white dark:border-[#4A6152] dark:text-[#EDF2E8]">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-dashed border-[#D4E0D2] bg-white/50 px-6 py-12 text-center dark:border-[#4A6152] dark:bg-[#1F2D24]/60">
              <p className="font-serif text-2xl text-[#273D2B] dark:text-[#F4F1EA]">Desain lainnya sedang disiapkan</p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#687363] dark:text-[#CBD2CC]">
                Saat ini {template.name} adalah desain yang tersedia di kategori {categoryLabel}. Jelajahi kategori lain untuk melihat koleksi yang ada.
              </p>
              <Link
                href="/katalog"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#D4E0D2] bg-white/70 px-5 py-3 text-sm font-semibold text-[#273D2B] transition hover:border-[#C5A059]/50 dark:border-[#4A6152] dark:bg-[#243329] dark:text-[#EDF2E8]"
              >
                Jelajahi katalog
                <ArrowUpRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
