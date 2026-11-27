import { MapPin, Phone, Clock, ArrowUpRight } from 'lucide-react';
import { TakashiHankoMark } from './TakashiLogo';
import { WHATSAPP_NUMBER } from '../data/menu';

export function StoreFooter() {
  return (
    <footer className="relative z-10 border-t border-[#E69F45]/15 bg-gradient-to-t from-[#0D0704]/95 via-[#0D0704]/85 to-transparent px-6 py-4 text-[#F4EFE6]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-5 md:grid-cols-3 md:items-start md:gap-6">
        {/* Kolom Kiri — Brand Story & Jam Buka */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <TakashiHankoMark className="h-6 w-6 shrink-0" />
            <span className="font-brand-poster text-sm font-bold tracking-[0.1em] text-[#F4EFE6]">
              TAKASHI MURA
            </span>
            <span className="font-jp-brush text-sm text-[#E69F45]">(高志村)</span>
          </div>
          <p className="max-w-sm text-[11.5px] leading-relaxed text-[#F4EFE6]/72">
            Ramen jalanan Tokyo dengan kaldu ayam kolagen 12 jam yang gurih, otentik, dan ramah di
            kantong.
          </p>
          <p className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#E69F45]">
            <Clock className="h-3.5 w-3.5 shrink-0" />
            <span>Buka Setiap Hari · 11.00 – 22.00 WIB</span>
          </p>
        </div>

        {/* Kolom Tengah — Alamat Kedai Offline */}
        <div className="flex flex-col gap-1.5 md:items-center md:text-center">
          <span className="font-jp-display text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#E69F45]/80">
            Kedai Offline
          </span>
          <div className="flex items-start gap-1.5 md:justify-center">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E69F45]" />
            <p className="max-w-xs text-[12px] font-medium leading-snug text-[#F4EFE6]/90">
              Jl. Soekarno Hatta No. 48, Lowokwaru, Kota Malang, Jawa Timur 65141
            </p>
          </div>
          <a
            href="https://maps.google.com/?q=Jalan+Soekarno+Hatta+Malang+Jawa+Timur"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1 text-[11px] font-semibold text-[#E69F45] underline decoration-[#E69F45]/40 underline-offset-4 transition-colors hover:text-[#F4EFE6] hover:decoration-[#F4EFE6]"
          >
            <span>Buka di Google Maps</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        {/* Kolom Kanan — Telepon / WhatsApp & Social Media */}
        <div className="flex flex-col gap-1.5 md:items-end md:text-right">
          <span className="font-jp-display text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#E69F45]/80">
            Kontak &amp; Sosial Media
          </span>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 font-[var(--font-mono)] text-xs font-bold tracking-wide text-[#F4EFE6] transition-colors hover:text-[#25D366]"
          >
            <Phone className="h-3.5 w-3.5 text-[#25D366]" />
            <span>0821-2345-678</span>
          </a>

          <div className="mt-0.5 flex flex-wrap items-center gap-3.5 text-[11.5px] text-[#F4EFE6]/78 md:justify-end">
            {/* Minimalist Instagram Link */}
            <a
              href="https://instagram.com/takashimura.ramen"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#E69F45]"
            >
              <svg
                className="h-3.5 w-3.5 text-[#E69F45]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>@takashimura.ramen</span>
            </a>

            {/* Minimalist TikTok Link */}
            <a
              href="https://tiktok.com/@takashimura.id"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#E69F45]"
            >
              <svg
                className="h-3.5 w-3.5 text-[#E69F45]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
              <span>@takashimura.id</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
