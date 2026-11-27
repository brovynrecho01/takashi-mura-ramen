import { useRef, useState } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'framer-motion';
import { Check, GripHorizontal } from 'lucide-react';
import { BowlState, MENU_ITEMS, MenuItem } from '../data/menu';
import { formatRupiah } from '../utils/format';

interface IngredientTrayProps {
  bowl: BowlState;
  bowlRef: React.RefObject<HTMLDivElement | null>;
  onDropItem: (item: MenuItem) => void;
  onDragHoverBowl: (isOver: boolean, item: MenuItem | null) => void;
}

/** Check if viewport coordinates (clientX, clientY) fall strictly inside the center bowl circle */
function isPointInsideBowl(
  bowlEl: HTMLDivElement | null,
  clientX: number,
  clientY: number
): boolean {
  if (!bowlEl) return false;
  const rect = bowlEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const radius = Math.min(rect.width, rect.height) * 0.48;
  const distance = Math.hypot(clientX - cx, clientY - cy);
  return distance <= radius;
}

export function IngredientTray({
  bowl,
  bowlRef,
  onDropItem,
  onDragHoverBowl,
}: IngredientTrayProps) {
  const [hoveredItem, setHoveredItem] = useState<MenuItem | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const didDragRef = useRef<Record<string, boolean>>({});

  const getItemCountInBowl = (item: MenuItem): number => {
    if (item.category === 'broth') return bowl.broth?.id === item.id ? 1 : 0;
    if (item.category === 'noodle') return bowl.noodle?.id === item.id ? 1 : 0;
    return bowl.toppings[item.id] ?? 0;
  };

  const handleDragStart = (item: MenuItem) => {
    didDragRef.current[item.id] = false;
    setDraggingId(item.id);
    setHoveredItem(null);
  };

  const handleDrag = (item: MenuItem, info: PanInfo) => {
    if (Math.hypot(info.offset.x, info.offset.y) > 8) {
      didDragRef.current[item.id] = true;
    }
    const clientX = info.point.x - window.scrollX;
    const clientY = info.point.y - window.scrollY;
    const over = isPointInsideBowl(bowlRef.current, clientX, clientY);
    onDragHoverBowl(over, over ? item : null);
  };

  const handleDragEnd = (item: MenuItem, info: PanInfo) => {
    const clientX = info.point.x - window.scrollX;
    const clientY = info.point.y - window.scrollY;
    const droppedInside = isPointInsideBowl(bowlRef.current, clientX, clientY);

    setDraggingId(null);
    onDragHoverBowl(false, null);

    if (droppedInside) {
      onDropItem(item);
    }
  };

  const handleTap = (item: MenuItem) => {
    // Allow quick tap-to-add (especially handy for touch/mobile) if user didn't drag
    if (didDragRef.current[item.id]) {
      didDragRef.current[item.id] = false;
      return;
    }
    onDropItem(item);
  };

  const getCategoryDotColor = (category: MenuItem['category']) => {
    if (category === 'broth') return 'bg-[#E69F45]';
    if (category === 'noodle') return 'bg-[#FACC15]';
    return 'bg-[#C8321E]';
  };

  return (
    <section
      aria-label="Nampan Bahan Ramen"
      className="relative flex flex-col items-center justify-center overflow-visible"
    >
      {/* Floating Editorial Tooltip (Anchored cleanly above tray, never clips or blocks drag) */}
      <div className="pointer-events-none mb-2 flex h-[66px] w-full max-w-[380px] items-end justify-center">
        <AnimatePresence mode="wait">
          {hoveredItem && !draggingId ? (
            <motion.div
              key={hoveredItem.id}
              initial={{ opacity: 0, y: 6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.97 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="w-full rounded-lg border border-[#E69F45]/35 bg-[#160E09] px-3.5 py-2.5 shadow-[0_14px_28px_rgba(0,0,0,0.68)]"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${getCategoryDotColor(hoveredItem.category)}`}
                  />
                  <span className="font-jp-display text-sm font-bold text-[#F4EFE6]">
                    {hoveredItem.name}
                  </span>
                  <span className="rounded bg-[#2A1E17] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#E69F45]">
                    {hoveredItem.categoryLabel}
                  </span>
                </div>
                <span className="font-[var(--font-mono)] text-xs font-bold text-[#E69F45]">
                  {formatRupiah(hoveredItem.price)}
                </span>
              </div>
              <p className="mt-1 line-clamp-1 text-[11px] text-[#F4EFE6]/75">
                {hoveredItem.description}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="tray-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center gap-1 pb-1 text-center"
            >
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E69F45]/25 bg-[#160E09]/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#E69F45]">
                <GripHorizontal className="h-3.5 w-3.5" />
                Nampan Bahan — Tarik atau Ketuk
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Circular Wooden Tray Container */}
      <div className="relative aspect-square w-[320px] select-none overflow-visible sm:w-[370px] xl:w-[415px]">
        {/* Circular Wooden Tray Base */}
        <img
          src="/assets/tray-circular.png"
          alt="Nampan Kayu Bundar Takashi Mura"
          draggable={false}
          className="pointer-events-none h-full w-full select-none object-contain drop-shadow-[0_22px_32px_rgba(0,0,0,0.72)]"
        />

        {/* 9 Draggable Ingredient Slots Mapped to the 8 Outer Wedges + 1 Center Dish */}
        {MENU_ITEMS.map((item) => {
          const count = getItemCountInBowl(item);
          const isActive = count > 0;
          const isDragging = draggingId === item.id;
          const isBroth = item.category === 'broth';
          const isCenter = Boolean(item.isCenterSlot);

          return (
            <div
              key={item.id}
              style={{
                left: `${item.trayPos.x}%`,
                top: `${item.trayPos.y}%`,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 overflow-visible ${
                isDragging ? 'z-50' : 'z-20 hover:z-30'
              }`}
            >
              <motion.div
                drag
                dragSnapToOrigin
                dragElastic={0.14}
                dragMomentum={false}
                dragTransition={{ bounceStiffness: 420, bounceDamping: 26 }}
                whileHover={{ scale: 1.09 }}
                whileDrag={{
                  scale: 1.18,
                  zIndex: 60,
                  cursor: 'grabbing',
                }}
                onDragStart={() => handleDragStart(item)}
                onDrag={(_, info) => handleDrag(item, info)}
                onDragEnd={(_, info) => handleDragEnd(item, info)}
                onHoverStart={() => setHoveredItem(item)}
                onHoverEnd={() =>
                  setHoveredItem((prev) => (prev?.id === item.id ? null : prev))
                }
                onTap={() => handleTap(item)}
                role="button"
                tabIndex={0}
                aria-label={`${item.name} — ${formatRupiah(item.price)}. Tarik ke mangkuk atau tekan Enter untuk menambahkan.`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onDropItem(item);
                  }
                }}
                className={`group relative flex cursor-grab flex-col items-center justify-center touch-none focus:outline-none ${
                  isCenter
                    ? 'h-[82px] w-[82px] sm:h-[94px] sm:w-[94px] xl:h-[104px] xl:w-[104px]'
                    : 'h-[78px] w-[78px] sm:h-[88px] sm:w-[88px] xl:h-[98px] xl:w-[98px]'
                }`}
              >
                {/* Ingredient Visual */}
                {isBroth ? (
                  /* Tight circular broth swatch mask cropping out outer ceramic rim */
                  <div
                    className={`relative h-[60px] w-[60px] overflow-hidden rounded-full ring-2 transition-all sm:h-[68px] sm:w-[68px] xl:h-[74px] xl:w-[74px] ${
                      isDragging
                        ? 'ring-[#E69F45] shadow-[0_25px_25px_rgba(0,0,0,0.55)]'
                        : isActive
                          ? 'ring-[#E69F45] shadow-[0_6px_14px_rgba(0,0,0,0.6)]'
                          : 'ring-amber-100/25 shadow-[0_6px_14px_rgba(0,0,0,0.55)] group-hover:ring-[#E69F45]/75'
                    }`}
                  >
                    <img
                      src={item.asset}
                      alt={item.name}
                      draggable={false}
                      className="pointer-events-none h-full w-full scale-[1.46] select-none object-cover"
                    />
                    {/* Glossy liquid specular highlight */}
                    <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-white/20 via-transparent to-black/25" />
                  </div>
                ) : (
                  <div
                    className={`relative flex h-[66px] w-[66px] items-center justify-center sm:h-[74px] sm:w-[74px] xl:h-[82px] xl:w-[82px] ${
                      isDragging
                        ? 'drop-shadow-[0_25px_25px_rgba(0,0,0,0.55)]'
                        : 'drop-shadow-[0_8px_10px_rgba(0,0,0,0.62)]'
                    }`}
                  >
                    <img
                      src={item.asset}
                      alt={item.name}
                      draggable={false}
                      className={`pointer-events-none select-none object-contain transition-transform ${
                        item.id === 'narutomaki-negi'
                          ? 'h-[86%] w-[98%]'
                          : item.id === 'ajitama-egg'
                            ? 'h-[82%] w-[92%]'
                            : item.id === 'aburi-chashu'
                              ? 'h-[86%] w-[94%]'
                              : 'h-[88%] w-[88%]'
                      }`}
                    />
                  </div>
                )}

                {/* Active In-Bowl Badge */}
                {isActive && !isDragging && (
                  <span
                    className="pointer-events-none absolute -top-0.5 right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full border border-[#F4EFE6]/40 bg-[#C8321E] px-1 font-[var(--font-mono)] text-[10px] font-bold text-[#F4EFE6] shadow-md"
                    aria-hidden="true"
                  >
                    {item.category === 'topping' && count > 1 ? (
                      `×${count}`
                    ) : (
                      <Check className="h-3 w-3 stroke-[3]" />
                    )}
                  </span>
                )}

                {/* Subtle Micro-Label Pill */}
                {!isDragging && (
                  <span
                    className={`pointer-events-none -mt-1.5 max-w-[84px] truncate rounded-full border px-1.5 py-[1px] text-[9.5px] font-semibold leading-tight tracking-tight shadow-sm backdrop-blur-sm transition-colors sm:text-[10px] ${
                      isActive
                        ? 'border-[#E69F45]/60 bg-[#2A170D]/95 text-[#FDE68A]'
                        : 'border-[#F4F1EA]/12 bg-[#140D09]/85 text-[#F4F1EA]/90 group-hover:border-[#E69F45]/50 group-hover:text-white'
                    }`}
                  >
                    {item.shortName}
                  </span>
                )}
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Category Legend Below Tray */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-[11px] font-medium text-[#F4EFE6]/80">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E69F45]/15 bg-[#160E09]/85 px-2.5 py-1">
          <span className="h-2 w-2 rounded-full bg-[#E69F45]" />
          Kuah (Pilih 1)
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E69F45]/15 bg-[#160E09]/85 px-2.5 py-1">
          <span className="h-2 w-2 rounded-full bg-[#FACC15]" />
          Mie (Pilih 1)
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E69F45]/15 bg-[#160E09]/85 px-2.5 py-1">
          <span className="h-2 w-2 rounded-full bg-[#C8321E]" />
          Topping (Bebas)
        </span>
      </div>
    </section>
  );
}
