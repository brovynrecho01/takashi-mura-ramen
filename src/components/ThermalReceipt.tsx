import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, MessageCircle, Flame, Store } from 'lucide-react';
import {
  BowlState,
  MENU_BY_ID,
  ORDER_TYPES,
  OrderType,
  SPICE_LEVELS,
  SpiceLevel,
} from '../data/menu';
import { buildWhatsAppUrl, calculateTotal, formatRupiah } from '../utils/format';

interface ThermalReceiptProps {
  bowl: BowlState;
  spiceLevel: SpiceLevel;
  orderType: OrderType;
  onChangeSpiceLevel: (level: SpiceLevel) => void;
  onChangeOrderType: (type: OrderType) => void;
  onRemoveBroth: () => void;
  onRemoveNoodle: () => void;
  onAdjustTopping: (toppingId: string, delta: number) => void;
  onRemoveTopping: (toppingId: string) => void;
}

export function ThermalReceipt({
  bowl,
  spiceLevel,
  orderType,
  onChangeSpiceLevel,
  onChangeOrderType,
  onRemoveBroth,
  onRemoveNoodle,
  onAdjustTopping,
  onRemoveTopping,
}: ThermalReceiptProps) {
  const total = calculateTotal(bowl);
  const canOrder = Boolean(bowl.broth && bowl.noodle);

  const toppingRows = useMemo(
    () =>
      Object.entries(bowl.toppings)
        .filter(([, qty]) => qty > 0)
        .map(([id, qty]) => ({ item: MENU_BY_ID[id], qty }))
        .filter((row) => Boolean(row.item)),
    [bowl.toppings]
  );

  const isEmpty = !bowl.broth && !bowl.noodle && toppingRows.length === 0;

  const helperText = !bowl.broth && !bowl.noodle
    ? 'Pilih minimal 1 Kuah & 1 Mie dulu ya'
    : !bowl.broth
      ? 'Pilih minimal 1 Kuah dulu ya'
      : 'Pilih minimal 1 Mie dulu ya';

  const receiptTime = useMemo(() => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return `${hh}:${mm} WIB`;
  }, []);

  const handleOrderClick = () => {
    if (!canOrder) return;
    const url = buildWhatsAppUrl(bowl, spiceLevel, orderType);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <aside
      aria-label="Struk Pesanan Takashi Mura"
      className="relative flex w-full max-w-[348px] flex-col items-center justify-center lg:max-w-[336px] xl:max-w-[356px]"
    >
      {/* Physical 2.5D Thermal Paper Wrapper */}
      <div className="relative w-full transition-transform duration-300 lg:rotate-[1deg] lg:hover:rotate-0">
        {/* Realistic drop shadow under serrated paper */}
        <div className="drop-shadow-[0_24px_34px_rgba(0,0,0,0.68)]">
          {/* Top Serrated Sawtooth Edge */}
          <div className="receipt-edge-top" aria-hidden="true" />

          {/* Main Thermal Paper Body */}
          <div className="receipt-paper px-5 py-4 text-[#141414]">
            {/* Thermal Receipt Header */}
            <div className="text-center font-[var(--font-mono)]">
              <div className="flex items-center justify-between text-[10px] text-[#141414]/55">
                <span>NO. #TM-018</span>
                <span>{receiptTime}</span>
              </div>

              <h2 className="font-brand-poster mt-1.5 text-xl font-bold tracking-[0.14em] text-[#141414]">
                TAKASHI MURA
              </h2>
              <p className="mt-0.5 text-[10.5px] font-bold tracking-[0.08em] text-[#C8321E]">
                <span className="font-jp-brush text-xs">高志村</span> — TOKYO YATAI RAMEN
              </p>
              <p className="mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#141414]/65">
                Kaldu 12 Jam · Racik Sendiri
              </p>

              <div
                aria-hidden="true"
                className="my-3 border-b border-dashed border-[#141414]/35"
              />
            </div>

            {/* Itemized Real-Time List */}
            <div className="receipt-scroll max-h-[215px] min-h-[126px] overflow-y-auto pr-0.5 font-[var(--font-mono)] text-xs">
              {isEmpty ? (
                <div className="flex h-[120px] flex-col items-center justify-center px-3 text-center">
                  <p className="text-[11.5px] leading-relaxed text-[#141414]/60">
                    Mangkuk masih kosong. Mulai racik ramenmu di sebelah kiri.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {/* KUAH Section */}
                  <div>
                    <div className="mb-1 flex items-center justify-between text-[10px] font-bold tracking-widest text-[#141414]/50">
                      <span>[ KUAH ]</span>
                      <span>{bowl.broth ? '1/1' : '0/1'}</span>
                    </div>
                    <AnimatePresence mode="popLayout">
                      {bowl.broth ? (
                        <motion.div
                          key={bowl.broth.id}
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          transition={{ duration: 0.18 }}
                          className="flex items-center justify-between gap-2 py-0.5"
                        >
                          <span className="truncate font-semibold text-[#141414]">
                            {bowl.broth.name}
                          </span>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <span className="font-semibold">
                              {formatRupiah(bowl.broth.price)}
                            </span>
                            <button
                              type="button"
                              onClick={onRemoveBroth}
                              title={`Hapus ${bowl.broth.name}`}
                              aria-label={`Hapus ${bowl.broth.name}`}
                              className="flex h-4.5 w-4.5 cursor-pointer items-center justify-center rounded text-[#141414]/45 transition-colors hover:bg-[#C83E2B]/15 hover:text-[#C83E2B]"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        </motion.div>
                      ) : (
                        <p className="text-[11px] italic text-[#141414]/40">
                          — Belum pilih kuah —
                        </p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* MIE Section */}
                  <div>
                    <div className="mb-1 flex items-center justify-between text-[10px] font-bold tracking-widest text-[#141414]/50">
                      <span>[ MIE ]</span>
                      <span>{bowl.noodle ? '1/1' : '0/1'}</span>
                    </div>
                    <AnimatePresence mode="popLayout">
                      {bowl.noodle ? (
                        <motion.div
                          key={bowl.noodle.id}
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          transition={{ duration: 0.18 }}
                          className="flex items-center justify-between gap-2 py-0.5"
                        >
                          <span className="truncate font-semibold text-[#141414]">
                            {bowl.noodle.name}
                          </span>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <span className="font-semibold">
                              {formatRupiah(bowl.noodle.price)}
                            </span>
                            <button
                              type="button"
                              onClick={onRemoveNoodle}
                              title={`Hapus ${bowl.noodle.name}`}
                              aria-label={`Hapus ${bowl.noodle.name}`}
                              className="flex h-4.5 w-4.5 cursor-pointer items-center justify-center rounded text-[#141414]/45 transition-colors hover:bg-[#C83E2B]/15 hover:text-[#C83E2B]"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        </motion.div>
                      ) : (
                        <p className="text-[11px] italic text-[#141414]/40">
                          — Belum pilih mie —
                        </p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* TOPPING Section */}
                  {toppingRows.length > 0 && (
                    <div>
                      <div className="mb-1 flex items-center justify-between text-[10px] font-bold tracking-widest text-[#141414]/50">
                        <span>[ TOPPING ]</span>
                        <span>{toppingRows.reduce((s, r) => s + r.qty, 0)} ITEM</span>
                      </div>
                      <div className="space-y-1">
                        <AnimatePresence mode="popLayout">
                          {toppingRows.map(({ item, qty }) => (
                            <motion.div
                              key={item.id}
                              layout
                              initial={{ opacity: 0, y: -6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, x: 10 }}
                              transition={{ duration: 0.18 }}
                              className="flex items-center justify-between gap-1.5 py-0.5"
                            >
                              <div className="flex min-w-0 items-center gap-1.5">
                                <span className="truncate font-medium text-[#141414]">
                                  {item.shortName}
                                </span>
                                {/* Subtle inline qty stepper */}
                                <div className="inline-flex shrink-0 items-center rounded border border-[#141414]/15 bg-[#141414]/[0.04]">
                                  <button
                                    type="button"
                                    onClick={() => onAdjustTopping(item.id, -1)}
                                    aria-label={`Kurangi ${item.name}`}
                                    className="flex h-4 w-4 cursor-pointer items-center justify-center text-[#141414]/65 hover:text-[#C83E2B]"
                                  >
                                    <Minus className="h-2.5 w-2.5" />
                                  </button>
                                  <span className="min-w-[16px] text-center text-[10px] font-bold">
                                    {qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => onAdjustTopping(item.id, 1)}
                                    disabled={qty >= 3}
                                    aria-label={`Tambah ${item.name}`}
                                    className="flex h-4 w-4 cursor-pointer items-center justify-center text-[#141414]/65 hover:text-[#141414] disabled:cursor-not-allowed disabled:opacity-30"
                                  >
                                    <Plus className="h-2.5 w-2.5" />
                                  </button>
                                </div>
                              </div>

                              <div className="flex shrink-0 items-center gap-1.5">
                                <span className="font-semibold">
                                  {formatRupiah(item.price * qty)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onRemoveTopping(item.id)}
                                  title={`Hapus ${item.name}`}
                                  aria-label={`Hapus ${item.name}`}
                                  className="flex h-4.5 w-4.5 cursor-pointer items-center justify-center rounded text-[#141414]/45 transition-colors hover:bg-[#C83E2B]/15 hover:text-[#C83E2B]"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Dashed Divider + TOTAL ESTIMASI */}
            <div
              aria-hidden="true"
              className="my-3 border-b border-dashed border-[#141414]/35"
            />

            <div className="flex items-baseline justify-between font-[var(--font-mono)]">
              <span className="text-xs font-bold tracking-wider text-[#141414]/80">
                TOTAL ESTIMASI
              </span>
              <motion.span
                key={total}
                initial={{ scale: 1.08, color: '#C83E2B' }}
                animate={{ scale: 1, color: '#141414' }}
                transition={{ duration: 0.25 }}
                className="text-lg font-extrabold tracking-tight"
              >
                {formatRupiah(total)}
              </motion.span>
            </div>

            {/* Mini-Selectors: Level Pedas & Tipe Pesanan */}
            <div className="mt-3.5 space-y-2.5 border-t border-dashed border-[#141414]/20 pt-3">
              {/* Level Pedas */}
              <div>
                <label className="mb-1 flex items-center gap-1 font-[var(--font-mono)] text-[10px] font-bold uppercase tracking-wider text-[#141414]/65">
                  <Flame className="h-3 w-3 text-[#C83E2B]" />
                  Level Pedas
                </label>
                <div className="grid grid-cols-3 gap-1">
                  {SPICE_LEVELS.map((level) => {
                    const active = spiceLevel === level;
                    return (
                      <button
                        key={level}
                        type="button"
                        onClick={() => onChangeSpiceLevel(level)}
                        className={`cursor-pointer rounded border px-1.5 py-1.5 text-[10.5px] font-semibold transition-all ${
                          active
                            ? 'border-[#C83E2B] bg-[#C83E2B] text-[#F4F1EA] shadow-sm'
                            : 'border-[#141414]/15 bg-white/50 text-[#141414]/75 hover:border-[#141414]/35'
                        }`}
                      >
                        {level}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tipe Pesanan */}
              <div>
                <label className="mb-1 flex items-center gap-1 font-[var(--font-mono)] text-[10px] font-bold uppercase tracking-wider text-[#141414]/65">
                  <Store className="h-3 w-3 text-[#141414]/70" />
                  Tipe Pesanan
                </label>
                <div className="grid grid-cols-3 gap-1">
                  {ORDER_TYPES.map((type) => {
                    const active = orderType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => onChangeOrderType(type)}
                        className={`cursor-pointer rounded border px-1.5 py-1.5 text-[10.5px] font-semibold transition-all ${
                          active
                            ? 'border-[#141414] bg-[#141414] text-[#F4F1EA] shadow-sm'
                            : 'border-[#141414]/15 bg-white/50 text-[#141414]/75 hover:border-[#141414]/35'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Primary High-Conversion WhatsApp CTA */}
            <div className="mt-3.5">
              <p className="mb-2 text-center font-[var(--font-mono)] text-[10px] font-semibold tracking-wide text-[#141414]/70">
                100% No Pork, No Lard · Halal-Friendly
              </p>

              <button
                type="button"
                onClick={handleOrderClick}
                disabled={!canOrder}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-3 text-[13px] font-bold text-white shadow-sm transition-colors hover:bg-[#20bd5a] active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-[#141414]/20 disabled:text-[#141414]/45 disabled:shadow-none"
              >
                <MessageCircle className="h-4 w-4 shrink-0 fill-current" />
                <span>Pesan Ramen Ini via WhatsApp</span>
              </button>

              {!canOrder ? (
                <p className="mt-1.5 text-center font-[var(--font-mono)] text-[10.5px] font-medium text-[#C8321E]">
                  * {helperText}
                </p>
              ) : (
                <p className="mt-1.5 text-center font-[var(--font-mono)] text-[10px] text-[#141414]/55">
                  Otomatis terhubung ke WhatsApp Takashi Mura
                </p>
              )}
            </div>

            {/* Decorative Thermal Barcode Footer */}
            <div className="mt-3 flex flex-col items-center opacity-50" aria-hidden="true">
              <div className="flex h-4 items-end gap-[2px]">
                {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1, 2, 1, 3, 1, 2].map(
                  (w, idx) => (
                    <span
                      key={idx}
                      style={{ width: `${w}px` }}
                      className="h-full bg-[#141414]"
                    />
                  )
                )}
              </div>
              <span className="mt-1 font-[var(--font-mono)] text-[8.5px] font-semibold tracking-[0.1em]">
                ARIGATO! KENYANG ENAK, DOMPET AMAN
              </span>
            </div>
          </div>

          {/* Bottom Serrated Sawtooth Edge */}
          <div className="receipt-edge-bottom" aria-hidden="true" />
        </div>
      </div>
    </aside>
  );
}
