import Link from "next/link";
import ThemeToggle from "../theme-toggle";
import { WHATSAPP_LINK } from "@/data/catalog";
import { ArrowUpRight } from "lucide-react";

type NavKey = "home" | "katalog" | "paket";

const navItems: { label: string; href: string; key: NavKey | null }[] = [
  { label: "Beranda", href: "/", key: "home" },
  { label: "Tentang", href: "/#tentang", key: null },
  { label: "Katalog", href: "/katalog", key: "katalog" },
  { label: "Paket", href: "/paket", key: "paket" },
  { label: "Fitur", href: "/#fitur", key: null },
  { label: "FAQ", href: "/#faq", key: null },
];

export default function SiteHeader({ active }: { active?: NavKey }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#D4E0D2]/60 bg-[#FAF7F2]/92 backdrop-blur-md dark:border-[#3A4D40]/80 dark:bg-[#18231A]/92 lg:backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8 lg:py-4">
        <Link href="/" className="group flex items-center gap-3">
          <img
            src="/logo.jpg"
            alt="Logo Kala Temu"
            className="h-11 w-11 rounded-full object-contain"
          />
          <div>
            <p className="font-serif text-2xl font-bold leading-none tracking-tight text-[#273D2B] dark:text-[#EDF2E8]">
              Kala Temu
            </p>
            <p className="mt-1 text-[9px] tracking-[0.28em] text-[#8B8A7E] dark:text-[#A8B8A5]">
              DIGITAL INVITATION STUDIO
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-[13px] font-medium text-[#596653] dark:text-[#C3D0C0] lg:flex">
          {navItems.map((item) => {
            const isActive = item.key !== null && item.key === active;
            const className = isActive
              ? "text-[#273D2B] transition hover:text-[#C5A059] dark:text-[#EDF2E8]"
              : "transition hover:text-[#C5A059]";
            return item.href.startsWith("/#") ? (
              <a key={item.label} href={item.href} className={className}>
                {item.label}
              </a>
            ) : (
              <Link key={item.label} href={item.href} className={className}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          <ThemeToggle />
          <a
            href={WHATSAPP_LINK}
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
              {navItems.map((item) => {
                const className =
                  "rounded-xl px-3 py-2.5 text-[#596653] transition duration-200 hover:bg-[#D4E0D2]/40 hover:text-[#273D2B] active:bg-[#D4E0D2]/50 dark:text-[#C3D0C0] dark:hover:bg-[#2A3A2D] dark:hover:text-[#EDF2E8]";
                return item.href.startsWith("/#") ? (
                  <a key={item.label} href={item.href} className={className}>
                    {item.label}
                  </a>
                ) : (
                  <Link key={item.label} href={item.href} className={className}>
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#273D2B] px-3 py-3 font-medium text-white transition duration-300 active:scale-[0.98] dark:bg-[#D3B06A] dark:text-[#18231A]"
              >
                Konsultasi Gratis
                <ArrowUpRight size={15} />
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
