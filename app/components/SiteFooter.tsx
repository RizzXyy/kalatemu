import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "@/data/catalog";

export default function SiteFooter() {
  return (
    <>
      <footer className="border-t border-[#D4E0D2] bg-[#F2EFE8] dark:border-[#4A6152] dark:bg-[#162019]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <img
                src="/logo.jpg"
                alt="Logo Kala Temu"
                className="h-11 w-11 shrink-0 rounded-full object-contain ring-1 ring-[#C5A059]/20 dark:ring-[#D4B68F]/25"
              />
              <div>
                <p className="font-serif text-2xl font-bold leading-none tracking-tight text-[#273D2B] dark:text-[#EDF2E8]">Kala Temu.</p>
                <p className="mt-1 text-[9px] tracking-[0.28em] text-[#8B8A7E] dark:text-[#A8B8A5]">DIGITAL INVITATION STUDIO</p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-8 text-[#687363] dark:text-[#CBD2CC]">
              Menghadirkan undangan digital yang elegan, personal, dan penuh makna.
              Karena setiap pertemuan punya cerita yang layak dikenang dengan indah.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#D4E0D2] bg-white/60 px-4 py-2 text-xs text-[#687363] dark:border-[#4A6152] dark:bg-[#243329]/80 dark:text-[#CBD2CC]">
              <span className="h-2 w-2 rounded-full bg-[#7A9A7A]" />
              Tersedia untuk konsultasi via WhatsApp
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-[#273D2B] dark:text-[#EDF2E8]">Jelajahi</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-[#687363] dark:text-[#CBD2CC]">
              <a href="/#tentang" className="transition hover:text-[#C5A059]">Tentang Kami</a>
              <Link href="/katalog" className="transition hover:text-[#C5A059]">Katalog Desain</Link>
              <Link href="/paket" className="transition hover:text-[#C5A059]">Paket Harga</Link>
              <a href="/#fitur" className="transition hover:text-[#C5A059]">Fitur Undangan</a>
              <a href="/#faq" className="transition hover:text-[#C5A059]">FAQ</a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-[#273D2B] dark:text-[#EDF2E8]">Hubungi Kami</h3>
            <p className="mt-5 text-sm leading-7 text-[#687363] dark:text-[#CBD2CC]">
              Punya rencana membuat undangan digital? Mari bicarakan ide indahmu bersama kami.
            </p>
            <a
              href={WHATSAPP_LINK}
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
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 pb-24 text-xs text-[#8B8A7E] dark:text-[#A8B8A5] sm:flex-row sm:pb-6 lg:px-8">
            <p>&copy; 2026 Kala Temu. All Rights Reserved.</p>
            <p className="tracking-wide">Crafted with care for every special moment.</p>
          </div>
        </div>
      </footer>

      <div
        style={{
          position: "fixed",
          right: "1.25rem",
          bottom: "max(1.25rem, env(safe-area-inset-bottom))",
          zIndex: 9999,
        }}
      >
        <a
          href={WHATSAPP_LINK}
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
    </>
  );
}
