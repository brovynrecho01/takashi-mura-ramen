import { useEffect } from 'react';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';
import { CheckCircle2, Circle, Utensils } from 'lucide-react';
import { BowlState, MenuItem } from '../data/menu';

interface RamenBowlProps {
  bowl: BowlState;
  bowlRef: React.RefObject<HTMLDivElement | null>;
  rotationAngle: number;
  bounceKey: number;
  isDragOver: boolean;
  draggedItem: MenuItem | null;
  toastMessage: string | null;
}

interface ToppingPlacement {
  id: string;
  asset: string;
  alt: string;
  className: string;
  baseRotate: number;
  stackOffset: { x: number; y: number; rotate: number };
}

const TOPPING_PLACEMENTS: ToppingPlacement[] = [
  {
    id: 'crispy-nori',
    asset: '/assets/topping-nori.png',
    alt: 'Crispy Nori',
    className: 'top-[10%] left-[14%] w-[31%]',
    baseRotate: -18,
    stackOffset: { x: 8, y: -6, rotate: -10 },
  },
  {
    id: 'aburi-chashu',
    asset: '/assets/topping-chashu.png',
    alt: 'Aburi Chicken Chashu',
    className: 'top-[19%] right-[13%] w-[37%]',
    baseRotate: 10,
    stackOffset: { x: -8, y: 8, rotate: 18 },
  },
  {
    id: 'ajitama-egg',
    asset: '/assets/topping-ajitama.png',
    alt: 'Ajitama Egg',
    className: 'bottom-[17%] left-[16%] w-[34%]',
    baseRotate: -10,
    stackOffset: { x: 6, y: -8, rotate: -2 },
  },
  {
    id: 'narutomaki-negi',
    asset: '/assets/topping-narutomaki-negi.png',
    alt: 'Narutomaki & Negi',
    className: 'bottom-[19%] right-[15%] w-[36%]',
    baseRotate: 6,
    stackOffset: { x: -6, y: -7, rotate: 14 },
  },
];

export function RamenBowl({
  bowl,
  bowlRef,
  rotationAngle,
  bounceKey,
  isDragOver,
  draggedItem,
  toastMessage,
}: RamenBowlProps) {
  const bounceControls = useAnimationControls();
  const isEmpty =
    !bowl.broth &&
    !bowl.noodle &&
    Object.values(bowl.toppings).every((q) => q <= 0);
  const toppingTotalCount = Object.values(bowl.toppings).reduce((sum, q) => sum + q, 0);

  useEffect(() => {
    if (bounceKey === 0) return;
    void bounceControls.start({
      scale: [1, 1.055, 0.992, 1],
      transition: { duration: 0.44, ease: [0.22, 1, 0.36, 1] },
    });
  }, [bounceKey, bounceControls]);

  const statusKey = isEmpty
    ? 'empty'
    : `${bowl.broth?.id ?? 'no-broth'}-${bowl.noodle?.id ?? 'no-noodle'}-${toppingTotalCount}`;

  return (
    <section
      aria-label="Mangkuk Ramen Interaktif"
      className="relative flex flex-col items-center justify-center py-2"
    >
      {/* Floating Drop / Action Feedback Copy (Smooth cross-fade) */}
      <div className="pointer-events-none mb-2 flex h-9 items-center justify-center">
        <AnimatePresence mode="wait">
          {isDragOver && draggedItem ? (
            <motion.div
              key="drag-over-pill"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="inline-flex items-center gap-2 rounded-md border border-[#E69F45]/75 bg-[#24140B] px-4 py-1.5 text-xs font-bold text-[#F4EFE6] shadow-md"
            >
              <span className="h-2 w-2 rounded-full bg-[#E69F45]" />
              Lepaskan untuk masukkan {draggedItem.name}
            </motion.div>
          ) : toastMessage ? (
            <motion.div
              key={toastMessage + bounceKey}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#E69F45]/35 bg-[#180F0A] px-3.5 py-1.5 text-xs font-semibold text-[#F4EFE6] shadow-md"
            >
              <Utensils className="h-3.5 w-3.5 text-[#E69F45]" />
              <span>{toastMessage}</span>
            </motion.div>
          ) : (
            <motion.div
              key="center-label"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-2 text-[#E69F45]/85"
            >
              <span className="font-jp-brush text-sm tracking-widest">ラーメン丼</span>
              <span className="text-[#E69F45]/45">·</span>
              <span className="font-jp-display text-[11px] font-bold tracking-[0.22em] text-[#F4EFE6]/75">
                MANGKUK RACIKAN
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Measured Drop Zone Circle (exact bowl geometry) */}
      <div
        ref={bowlRef}
        className="relative aspect-square w-[300px] select-none sm:w-[365px] xl:w-[415px]"
      >
        {/* Grounded Static 2.5D Table Cast Shadow (does not spin with bowl) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[4%] rounded-full bg-black/70 blur-2xl"
          style={{ transform: 'translate(10px, 18px)' }}
        />

        {/* Warm Amber Drop-Target Ring when dragging an ingredient over the bowl */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: isDragOver ? 1 : 0,
            scale: isDragOver ? 1.03 : 0.97,
          }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute -inset-2.5 rounded-full border-2 border-dashed border-[#E69F45]"
        />

        {/* Bowl Bounce + Spin Container */}
        <motion.div
          animate={bounceControls}
          className="relative h-full w-full will-change-transform"
        >
          <motion.div
            animate={{
              rotate: rotationAngle,
              scale: isDragOver ? 1.025 : 1,
            }}
            transition={{
              rotate: { type: 'spring', stiffness: 125, damping: 16, mass: 0.95 },
              scale: { duration: 0.2 },
            }}
            className="relative h-full w-full will-change-transform"
          >
            {/* LAYER 1 (z-10): Base Ceramic Bowl + Pixel-Locked Broth Cross-Fade */}
            <div className="pointer-events-none absolute inset-0 z-10">
              <img
                src="/assets/bowl-empty.png"
                alt="Mangkuk Keramik Kosong Takashi Mura"
                draggable={false}
                className="h-full w-full object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.65)]"
              />

              <AnimatePresence mode="sync">
                {bowl.broth && (
                  <motion.img
                    key={bowl.broth.id}
                    src={bowl.broth.asset}
                    alt={`Kuah ${bowl.broth.name}`}
                    draggable={false}
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                )}
              </AnimatePresence>
            </div>

            {/* LAYER 2 (z-20): Centered Noodle Nest (~62% bowl diameter) */}
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
              <AnimatePresence mode="wait">
                {bowl.noodle && (
                  <motion.div
                    key={bowl.noodle.id}
                    initial={{ opacity: 0, scale: 0.72 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="relative flex h-[62%] w-[62%] items-center justify-center"
                  >
                    <img
                      src={bowl.noodle.asset}
                      alt={bowl.noodle.name}
                      draggable={false}
                      className="h-full w-full object-contain drop-shadow-[0_7px_12px_rgba(18,10,4,0.6)]"
                    />
                    {/* Subtle broth surface sheen so noodles look nestled in hot broth */}
                    {bowl.broth && (
                      <div
                        className="pointer-events-none absolute inset-[6%] rounded-full"
                        style={{
                          boxShadow:
                            bowl.broth.id === 'spicy-tantan'
                              ? 'inset 0 0 18px rgba(175, 42, 12, 0.32)'
                              : bowl.broth.id === 'tokyo-shoyu'
                                ? 'inset 0 0 18px rgba(92, 42, 14, 0.32)'
                                : 'inset 0 0 18px rgba(235, 205, 160, 0.28)',
                        }}
                      />
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* LAYER 3 (z-30): Chef-Plated Non-Overlapping Toppings */}
            <div className="pointer-events-none absolute inset-0 z-30">
              <AnimatePresence>
                {TOPPING_PLACEMENTS.map((slot) => {
                  const qty = bowl.toppings[slot.id] ?? 0;
                  if (qty <= 0) return null;

                  return (
                    <motion.div
                      key={slot.id}
                      initial={{ opacity: 0, scale: 1.32, y: -16 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.72 }}
                      transition={{ type: 'spring', stiffness: 290, damping: 22 }}
                      className={`absolute ${slot.className}`}
                      style={{ transformOrigin: 'center center' }}
                    >
                      {/* Secondary stacked visual layer when qty >= 2 */}
                      {qty >= 2 && (
                        <img
                          src={slot.asset}
                          alt=""
                          aria-hidden="true"
                          draggable={false}
                          style={{
                            transform: `translate(${slot.stackOffset.x}px, ${slot.stackOffset.y}px) rotate(${slot.stackOffset.rotate}deg) scale(0.94)`,
                          }}
                          className="absolute inset-0 h-full w-full object-contain opacity-95 drop-shadow-[0_6px_10px_rgba(0,0,0,0.55)]"
                        />
                      )}

                      {/* Primary chef-plated topping */}
                      <img
                        src={slot.asset}
                        alt={slot.alt}
                        draggable={false}
                        style={{ transform: `rotate(${slot.baseRotate}deg)` }}
                        className="relative h-full w-full object-contain drop-shadow-[0_8px_12px_rgba(0,0,0,0.6)]"
                      />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>

        {/* Empty State Pulsing Amber Ring + Campaign Copy (Smooth 0.4s cross-fade) */}
        <AnimatePresence mode="wait">
          {isEmpty && !isDragOver && (
            <motion.div
              key="bowl-empty-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="pointer-events-none absolute inset-[13%] z-30 flex items-center justify-center rounded-full"
            >
              <div className="empty-bowl-ring absolute inset-0 rounded-full border-2 border-dashed border-[#E69F45]/75 shadow-[inset_0_0_20px_rgba(230,159,69,0.18)]" />
              <div className="max-w-[205px] rounded-lg border border-[#E69F45]/35 bg-[#160D08]/92 px-4 py-2.5 text-center shadow-lg">
                <p className="font-jp-display text-xs font-bold leading-snug text-[#F4EFE6] sm:text-[13px]">
                  Mangkuk masih kosong.
                </p>
                <p className="mt-0.5 text-[11px] font-medium leading-snug text-[#E69F45]">
                  Tarik kuah &amp; mie ke sini — mulai Rp36.000!
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* LAYER 4 (z-40): Atmospheric Rising Steam Wisps */}
        <AnimatePresence>
          {bowl.broth && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-40 overflow-visible"
            >
              <div
                className="steam-wisp-a absolute left-[28%] top-[24%] h-28 w-20 rounded-full bg-white/30 blur-2xl"
                style={{ animationDelay: '0s' }}
              />
              <div
                className="steam-wisp-b absolute left-[46%] top-[18%] h-32 w-24 rounded-full bg-[#FFF7E6]/25 blur-2xl"
                style={{ animationDelay: '1.4s' }}
              />
              <div
                className="steam-wisp-a absolute left-[56%] top-[28%] h-24 w-16 rounded-full bg-white/25 blur-xl"
                style={{ animationDelay: '2.7s' }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Dynamic Status Copy Below Bowl (Animated cross-fade with AnimatePresence mode="wait") */}
      <div className="mt-3 min-h-[34px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {isEmpty ? (
            <motion.p
              key="status-empty"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.4 }}
              className="text-center text-xs font-medium text-[#F4EFE6]/72"
            >
              Pilih <span className="text-[#E69F45]">1 Kuah</span> +{' '}
              <span className="text-[#E69F45]">1 Mie</span> untuk mulai — topping bebas sesuai
              selera.
            </motion.p>
          ) : (
            <motion.div
              key={statusKey}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold"
            >
              <span
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1 transition-colors ${
                  bowl.broth
                    ? 'border-[#E69F45]/50 bg-[#25170D] text-[#F4EFE6]'
                    : 'border-[#F4EFE6]/15 bg-[#160F0A]/85 text-[#F4EFE6]/55'
                }`}
              >
                {bowl.broth ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#E69F45]" />
                ) : (
                  <Circle className="h-3.5 w-3.5 opacity-50" />
                )}
                Kuah: {bowl.broth ? bowl.broth.shortName : 'Belum dipilih'}
              </span>

              <span
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1 transition-colors ${
                  bowl.noodle
                    ? 'border-[#E69F45]/50 bg-[#25170D] text-[#F4EFE6]'
                    : 'border-[#F4EFE6]/15 bg-[#160F0A]/85 text-[#F4EFE6]/55'
                }`}
              >
                {bowl.noodle ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#E69F45]" />
                ) : (
                  <Circle className="h-3.5 w-3.5 opacity-50" />
                )}
                Mie: {bowl.noodle ? bowl.noodle.shortName : 'Belum dipilih'}
              </span>

              <span
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1 transition-colors ${
                  toppingTotalCount > 0
                    ? 'border-[#C8321E]/55 bg-[#2A120E] text-[#F4EFE6]'
                    : 'border-[#F4EFE6]/15 bg-[#160F0A]/85 text-[#F4EFE6]/55'
                }`}
              >
                Topping: {toppingTotalCount}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
