"use client";

import { useState } from "react";
import { ExternalLink, Monitor, Smartphone } from "lucide-react";

type Props = {
  name: string;
  thumbnail: string;
  demoUrl?: string;
};

export default function PreviewPane({ name, thumbnail, demoUrl }: Props) {
  const [mode, setMode] = useState<"mobile" | "desktop">("mobile");

  return (
    <div className="rounded-3xl border border-[#DCE6D8] bg-white/70 p-4 shadow-[0_10px_40px_-30px_rgba(39,61,43,0.35)] dark:border-[#4A6152] dark:bg-[#1F2D24] dark:shadow-[0_16px_45px_-28px_rgba(0,0,0,0.5)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.24em] text-[#A68A4E] dark:text-[#D4B68F]">PREVIEW DESAIN</p>
          <p className="mt-2 text-sm text-[#687363] dark:text-[#CBD2CC]">Lihat tampilan undangan dalam mode HP atau Desktop.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-full border border-[#D4E0D2] bg-[#FAF7F2] p-1 dark:border-[#4A6152] dark:bg-[#18231A]">
            <button
              type="button"
              onClick={() => setMode("mobile")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                mode === "mobile"
                  ? "bg-[#273D2B] text-[#F3EBDD] dark:bg-[#D3B06A] dark:text-[#18231A]"
                  : "text-[#596653] hover:text-[#273D2B] dark:text-[#C3D0C0] dark:hover:text-[#EDF2E8]"
              }`}
            >
              <Smartphone size={14} />
              HP
            </button>
            <button
              type="button"
              onClick={() => setMode("desktop")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                mode === "desktop"
                  ? "bg-[#273D2B] text-[#F3EBDD] dark:bg-[#D3B06A] dark:text-[#18231A]"
                  : "text-[#596653] hover:text-[#273D2B] dark:text-[#C3D0C0] dark:hover:text-[#EDF2E8]"
              }`}
            >
              <Monitor size={14} />
              Desktop
            </button>
          </div>
          {demoUrl ? (
            <a
              href={demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4E0D2] bg-white/70 px-4 py-2.5 text-xs font-semibold text-[#273D2B] transition hover:border-[#C5A059]/50 dark:border-[#4A6152] dark:bg-[#243329] dark:text-[#EDF2E8]"
            >
              Buka Fullscreen
              <ExternalLink size={14} />
            </a>
          ) : null}
        </div>
      </div>

      <div className="mt-6 flex justify-center rounded-2xl bg-[#EDF3EA] p-4 dark:bg-[#141D17] sm:p-8">
        <div
          className={`overflow-hidden border border-[#D4E0D2] bg-white shadow-[0_20px_60px_-30px_rgba(39,61,43,0.45)] transition-all duration-300 dark:border-[#4A6152] dark:bg-[#18231A] ${
            mode === "mobile"
              ? "w-full max-w-[390px] rounded-[2rem]"
              : "w-full max-w-[980px] rounded-2xl"
          }`}
        >
          <div className="flex items-center gap-1.5 border-b border-[#E6ECE3] bg-[#FAF7F2] px-4 py-3 dark:border-[#3A4D40] dark:bg-[#1F2D24]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E7C9C2]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E8DDB8]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#CFE0C9]" />
            <span className="ml-3 truncate text-[11px] text-[#8B8A7E] dark:text-[#A8B8A5]">
              {demoUrl ? `Preview ${name}` : `Preview gambar — ${name}`}
            </span>
          </div>

          {demoUrl ? (
            <iframe
              title={`Preview ${name}`}
              src={demoUrl}
              className={`w-full bg-white ${mode === "mobile" ? "h-[680px]" : "h-[620px]"}`}
              loading="lazy"
            />
          ) : (
            <div className={mode === "mobile" ? "h-[680px]" : "h-[620px]"}>
              <img
                src={thumbnail}
                alt={`Preview desain ${name}`}
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
