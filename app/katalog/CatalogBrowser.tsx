"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { catalogCategories, templates } from "@/data/catalog";

export default function CatalogBrowser() {
  const searchParams = useSearchParams();
  const activeKategori = searchParams.get("kategori") ?? "semua";
  const [query, setQuery] = useState("");

  const activeCategory =
    activeKategori === "semua"
      ? null
      : catalogCategories.find((c) => c.slug === activeKategori) ?? null;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return templates.filter((t) => {
      const matchCategory = !activeCategory || t.categorySlug === activeCategory.slug;
      const matchQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.styleTag.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [activeCategory, query]);

  const tabs = [{ slug: "semua", label: "SEMUA" }, ...catalogCategories];

  const countLabel = activeCategory
    ? `Menampilkan ${filtered.length} desain pada ${activeCategory.label}`
    : `Menampilkan ${filtered.length} desain dari semua kategori`;

  return (
    <>
      <section className="border-b border-[#DCE6D8] bg-[#F7F4EE] py-16 dark:border-[#3A4D40]/60 dark:bg-[#141D17] lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.32em] text-[#A68A4E] dark:text-[#D4B68F]">
            <span className="hidden h-px w-8 bg-[#C5A059]/60 dark:bg-[#D4B68F]/60 sm:inline-block" />
            DESIGN COLLECTION
            <span className="hidden h-px w-8 bg-[#C5A059]/60 dark:bg-[#D4B68F]/60 sm:inline-block" />
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-[#273D2B] dark:text-[#F4F1EA] md:text-5xl">
            Sebuah Cerita di Setiap Desain
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-8 text-[#687363] dark:text-[#CBD2CC]">
            Pilih gaya yang paling mewakili ceritamu. Setiap template dirancang dengan nuansa
            yang hangat, elegan, dan berkesan.
          </p>

          <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="w-full lg:max-w-md">
              <label htmlFor="catalog-search" className="sr-only">
                Cari nama tema
              </label>
              <div className="relative">
                <Search
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8B8A7E] dark:text-[#A8B8A5]"
                />
                <input
                  id="catalog-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari nama tema..."
                  className="w-full rounded-full border border-[#D4E0D2] bg-white/80 py-3.5 pl-11 pr-5 text-sm text-[#273D2B] placeholder:text-[#8B8A7E] outline-none transition focus:border-[#C5A059]/60 focus:ring-2 focus:ring-[#C5A059]/15 dark:border-[#4A6152] dark:bg-[#1F2D24] dark:text-[#EDF2E8] dark:placeholder:text-[#A8B8A5] dark:focus:border-[#D4B68F]/50 dark:focus:ring-[#D4B68F]/10"
                />
              </div>
            </div>
            <p className="text-sm text-[#687363] dark:text-[#CBD2CC]">{countLabel}</p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div>
            <div className="mb-6 flex items-center justify-between gap-4">
              <p className="font-serif text-2xl text-[#273D2B] dark:text-[#EDF2E8]">Jelajahi Berdasarkan Gaya</p>
              <span className="hidden h-px flex-1 bg-gradient-to-r from-[#D4E0D2] to-transparent dark:from-[#4A6152] sm:block" />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
              {tabs.map((tab) => {
                const isActive = tab.slug === activeKategori;
                const href = tab.slug === "semua" ? "/katalog" : `/katalog?kategori=${tab.slug}`;
                return (
                  <Link
                    key={tab.slug}
                    href={href}
                    scroll={false}
                    className={`group relative overflow-hidden rounded-xl px-4 py-4 text-center text-[11px] font-bold tracking-[0.14em] transition duration-300 hover:-translate-y-1 hover:shadow-lg ${
                      isActive
                        ? "bg-[#C5A47E] text-[#18231A] shadow-md shadow-[#C5A47E]/15 dark:bg-[#D3B06A] dark:text-[#18231A]"
                        : "border border-[#DCE6D8] bg-white/80 text-[#596653] hover:border-[#C5A059]/40 hover:text-[#273D2B] dark:border-[#4A6152] dark:bg-[#1F2C22]/90 dark:text-[#C3D0C0] dark:hover:text-[#EDF2E8]"
                    }`}
                  >
                    <span className="relative z-10">{tab.label}</span>
                    {!isActive && (
                      <span className="absolute inset-0 bg-gradient-to-br from-[#F6F8F4] to-[#EDF3EA] opacity-0 transition duration-300 group-hover:opacity-100 dark:from-[#243329] dark:to-[#2A3A2D]" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((template) => (
                <Link
                  key={template.slug}
                  href={`/katalog/${template.slug}`}
                  className="template-card group block overflow-hidden rounded-3xl border border-[#DCE6D8] bg-white/70 shadow-[0_10px_40px_-30px_rgba(39,61,43,0.35)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_70px_-35px_rgba(39,61,43,0.4)] active:scale-[0.99] dark:border-[#4A6152] dark:bg-[#223128] dark:shadow-[0_16px_45px_-28px_rgba(0,0,0,0.5)]"
                >
                  <div className="relative h-[420px] overflow-hidden">
                    <img
                      src={template.thumbnail}
                      alt={template.name}
                      className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#273D2B]/55 via-[#273D2B]/10 to-transparent opacity-80" />
                    <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                      <span className="rounded-full bg-[#FAF7F2]/95 px-4 py-2 text-[11px] font-medium tracking-[0.16em] text-[#273D2B] shadow-sm backdrop-blur dark:bg-[#1F2C22]/95 dark:text-[#EDF2E8]">
                        {template.styleTag}
                      </span>
                    </div>
                    <div className="template-overlay absolute bottom-5 left-5 right-5 flex translate-y-3 items-end justify-between gap-4 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <p className="max-w-[220px] text-sm leading-6 text-[#F6F3EC]">
                        Sentuhan desain {template.styleTag.toLowerCase()} yang hangat dan timeless.
                      </p>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2] text-[#273D2B] shadow-sm dark:bg-[#18231A] dark:text-[#EDF2E8]">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 p-6">
                    <div>
                      <p className="text-[11px] tracking-[0.2em] text-[#A68A4E] dark:text-[#D3B06A]">{template.typeLabel}</p>
                      <h3 className="mt-2 font-serif text-2xl text-[#273D2B] dark:text-[#EDF2E8]">{template.name}</h3>
                    </div>
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D4E0D2] text-[#273D2B] transition duration-300 group-hover:border-[#273D2B] group-hover:bg-[#273D2B] group-hover:text-white dark:border-[#4A6152] dark:text-[#EDF2E8]"
                    >
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-3xl border border-dashed border-[#D4E0D2] bg-white/50 px-6 py-16 text-center dark:border-[#4A6152] dark:bg-[#1F2D24]/60">
              <p className="font-serif text-2xl text-[#273D2B] dark:text-[#F4F1EA]">Belum ada desain di kategori ini</p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#687363] dark:text-[#CBD2CC]">
                Koleksi untuk kategori ini sedang disiapkan. Kamu bisa lihat kategori lain atau konsultasikan kebutuhan desainmu dengan kami.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/katalog"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4E0D2] bg-white/70 px-5 py-3 text-sm font-semibold text-[#273D2B] transition hover:border-[#C5A059]/50 dark:border-[#4A6152] dark:bg-[#243329] dark:text-[#EDF2E8]"
                >
                  Lihat semua kategori
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
