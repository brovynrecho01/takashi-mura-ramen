import { useId } from 'react';

interface TakashiHankoMarkProps {
  className?: string;
}

/**
 * High-precision SVG Bushido "TM" Hanko logomark
 * Replicating the orthographic Vermilion Red (#C8321E) rounded square stamp
 * with thin organic inner black frame and cream-white outlined sword-stroke "TM".
 */
export function TakashiHankoMark({ className = 'h-12 w-12' }: TakashiHankoMarkProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `hanko-red-${uid}`;
  const filterId = `brush-rough-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D23722" />
          <stop offset="55%" stopColor="#C8321E" />
          <stop offset="100%" stopColor="#AE2615" />
        </linearGradient>
        <filter id={filterId} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.14"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="1.35"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>

      {/* Rounded Vermilion Red Hanko Base */}
      <rect x="2" y="2" width="96" height="96" rx="18" fill={`url(#${gradId})`} />

      {/* Organic Ink Stamp Distress & Corner Specks */}
      <g opacity="0.2" fill="#120B08">
        <circle cx="14" cy="18" r="1.4" />
        <circle cx="84" cy="16" r="1.1" />
        <circle cx="87" cy="81" r="1.8" />
        <circle cx="79" cy="86" r="1.2" />
        <circle cx="16" cy="83" r="1.3" />
        <path d="M72 88 L88 72 L91 77 L77 91 Z" opacity="0.32" />
        <path d="M10 15 L22 9 L24 12 L12 18 Z" opacity="0.24" />
      </g>

      {/* Thin Inner Black Organic Frame */}
      <rect
        x="9.5"
        y="9.5"
        width="81"
        height="81"
        rx="11"
        stroke="#120B08"
        strokeWidth="3.6"
        filter={`url(#${filterId})`}
      />

      {/* Cream-White (#F4EFE6) Bushido Sword-Slash Outline */}
      <g transform="translate(1.8, 1.4)" fill="#F4EFE6">
        <path d="M16 39 C28 34 52 28 84 22 C73 28 53 34 39 38 C28 41 21 43 17 44 Z" />
        <path d="M35 35 L43 34 C41 50 38 66 34 83 C32 71 33 52 35 35 Z" />
        <path d="M47 81 C47 64 49 48 52 38 L58 37 L63 55 C68 47 73 39 78 33 L82 35 C79 51 75 67 71 82 C70 70 72 57 74 45 L62 65 L59 65 L55 48 C53 60 51 71 49 82 Z" />
      </g>

      {/* Core Black Bushido Ink Monogram "TM" */}
      <g fill="#120B08">
        <path d="M15 38.5 C27 33.5 51 27.5 83.5 21.5 C72.5 27.5 52.5 33.5 38.5 37.5 C27.5 40.5 20.5 42.5 16.5 43.5 L18 40.2 Z" />
        <path d="M34.2 35.2 L42.4 33.8 C40.5 49.5 37.6 66 33.4 82.8 C31.4 70.5 32.2 52 34.2 35.2 Z" />
        <path d="M46.2 80.5 C46.4 63.5 48.5 47.5 51.5 37.5 L57.5 36.5 L62.5 54.5 C67.5 46.5 72.5 38.5 77.5 32.5 L81.5 34.5 C78.5 50.5 74.5 66.5 70.5 81.5 C69.5 69.5 71.5 56.5 73.5 44.5 L61.5 64.5 L58.5 64.5 L54.5 47.5 C52.5 59.5 50.5 70.5 48.5 81.5 Z" />
      </g>
    </svg>
  );
}

/**
 * Horizontal Header Lockup replicating the orthographic brand sheet:
 * [TM Bushido Hanko] | TAKASHI MURA / YATAI RAMEN [高志] | 高志村
 */
export function TakashiLogo() {
  return (
    <div className="flex items-center gap-2.5 sm:gap-3">
      {/* Left: Square Vermilion Bushido TM Hanko */}
      <TakashiHankoMark className="h-11 w-11 shrink-0 drop-shadow-[0_4px_10px_rgba(0,0,0,0.65)] sm:h-12 sm:w-12" />

      {/* Center: Condensed Poster Wordmark + Gold Subtext + Mini Red Hanko */}
      <div className="flex flex-col justify-center leading-none">
        <h1 className="font-brand-poster text-[21px] font-bold uppercase leading-[0.95] tracking-[0.06em] text-[#F4EFE6] sm:text-[25px]">
          TAKASHI MURA
        </h1>
        <div className="mt-1 flex items-center gap-1.5">
          <span className="font-brand-poster text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E69F45] sm:text-[12px]">
            YATAI RAMEN
          </span>
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center rounded-[3px] bg-[#C8321E] px-1 py-[1px] font-jp-brush text-[9px] font-bold leading-none text-[#140B07] shadow-sm"
          >
            高志
          </span>
        </div>
      </div>

      {/* Right: Expressive Bushido Brush Kanji 高志村 */}
      <span
        aria-label="Takashi Mura dalam aksara Kanji"
        className="font-jp-brush ml-0.5 hidden select-none text-[26px] leading-none tracking-[0.04em] text-[#F4EFE6]/95 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] sm:inline-block xl:text-[30px]"
      >
        高志村
      </span>
    </div>
  );
}
