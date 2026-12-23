import type { Metadata } from "next";
import { Suspense } from "react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import CatalogBrowser from "./CatalogBrowser";

export const metadata: Metadata = {
  title: "Katalog Desain | Kala Temu",
  description:
    "Jelajahi koleksi desain undangan digital Kala Temu. Pilih gaya yang paling mewakili ceritamu.",
};

export default function KatalogPage() {
  return (
    <main className="grain relative min-h-screen overflow-x-clip bg-[#FAF7F2] text-[#273D2B] dark:bg-[#18231A] dark:text-[#EDF2E8]">
      <SiteHeader active="katalog" />
      <Suspense
        fallback={
          <section className="py-24">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <div className="h-10 w-56 animate-pulse rounded-full bg-[#D4E0D2]/60 dark:bg-[#2A3A2D]" />
              <div className="mt-6 h-14 w-full max-w-xl animate-pulse rounded-2xl bg-[#D4E0D2]/50 dark:bg-[#2A3A2D]" />
              <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-[520px] animate-pulse rounded-3xl bg-[#D4E0D2]/40 dark:bg-[#223128]"
                  />
                ))}
              </div>
            </div>
          </section>
        }
      >
        <CatalogBrowser />
      </Suspense>
      <SiteFooter />
    </main>
  );
}
