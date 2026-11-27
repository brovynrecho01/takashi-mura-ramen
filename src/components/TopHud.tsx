import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { TakashiLogo } from './TakashiLogo';

interface TopHudProps {
  onChefRecommendation: () => void;
  onResetBowl: () => void;
  isEmpty: boolean;
  isAnimatingChef: boolean;
}

export function TopHud({
  onChefRecommendation,
  onResetBowl,
  isEmpty,
  isAnimatingChef,
}: TopHudProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-30 w-full bg-gradient-to-b from-[#120A06]/95 via-[#120A06]/80 to-transparent"
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 pt-3.5 pb-5 lg:flex-nowrap lg:px-6">
        {/* Left: Orthographic Bushido Horizontal Logo + Soft-Gold Editorial Sub-Line */}
        <div className="flex flex-col">
          <TakashiLogo />
          <p className="mt-1.5 text-[11px] font-medium tracking-[0.03em] text-[#E69F45]/90">
            100% No Pork, No Lard · Halal-Friendly · Kaldu Ayam 12 Jam
          </p>
        </div>

        {/* Center: Campaign Value Copy */}
        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="order-3 w-full text-center text-xs leading-relaxed font-medium text-[#F4EFE6]/85 lg:order-2 lg:w-auto lg:max-w-[440px] lg:text-[13px]"
        >
          Rasa otentik jalanan Tokyo yang{' '}
          <span className="font-semibold text-[#E69F45]">ramah di kantong</span> — mulai{' '}
          <span className="font-bold text-[#F4EFE6]">Rp36.000</span> sudah dapat semangkuk lengkap.
          Tarik bahan ke mangkuk &amp; pesan!
        </motion.p>

        {/* Right: Matte Traditional Action Buttons (No AI sparkle, no neon glow) */}
        <div className="order-2 flex items-center gap-2.5 lg:order-3">
          <button
            type="button"
            onClick={onChefRecommendation}
            disabled={isAnimatingChef}
            title="Paket Hemat Rp65rb — Tori Paitan, Curly Sapporo, Chashu, Ajitama & Nori"
            className="flex cursor-pointer flex-col items-center justify-center rounded-md border border-[#E69F45]/30 bg-[#B83222] px-3.5 py-1.5 text-center text-[#F4EFE6] shadow-md transition-colors hover:bg-[#9E281A] active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
          >
            <span className="font-jp-display text-xs font-bold tracking-wide sm:text-[13px]">
              Racikan Favorit Chef
            </span>
            <span className="text-[10px] font-medium text-[#F4EFE6]/80">
              Paket Hemat Rp65rb
            </span>
          </button>

          <button
            type="button"
            onClick={onResetBowl}
            disabled={isEmpty || isAnimatingChef}
            className="inline-flex h-[42px] cursor-pointer items-center gap-1.5 rounded-md border border-[#E69F45]/20 bg-[#21150F] px-3 text-xs font-semibold text-[#F4EFE6]/85 shadow-sm transition-colors hover:border-[#E69F45]/40 hover:bg-[#2C1C14] hover:text-[#F4EFE6] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Kosongkan Mangkuk</span>
            <span className="sm:hidden">Reset</span>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
