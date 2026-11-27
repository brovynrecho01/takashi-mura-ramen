import { BowlState, MENU_BY_ID, OrderType, SpiceLevel, WHATSAPP_NUMBER } from '../data/menu';

/** Format integer to Indonesian Rupiah style: Rp28.000 */
export function formatRupiah(amount: number): string {
  const formatted = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `Rp${formatted}`;
}

/** Calculate total bowl price */
export function calculateTotal(bowl: BowlState): number {
  let total = 0;
  if (bowl.broth) total += bowl.broth.price;
  if (bowl.noodle) total += bowl.noodle.price;
  for (const [id, qty] of Object.entries(bowl.toppings)) {
    const item = MENU_BY_ID[id];
    if (item && qty > 0) {
      total += item.price * qty;
    }
  }
  return total;
}

/** Build the locked WhatsApp handoff URL with exact Bahasa Indonesia message structure */
export function buildWhatsAppUrl(
  bowl: BowlState,
  spiceLevel: SpiceLevel,
  orderType: OrderType
): string {
  const total = calculateTotal(bowl);
  const toppingEntries = Object.entries(bowl.toppings)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({ item: MENU_BY_ID[id], qty }))
    .filter((entry) => Boolean(entry.item));

  const lines: string[] = [
    'Halo Takashi Mura! Saya mau pesan ramen racikan sendiri:',
    '',
    `- Kuah: ${bowl.broth ? `${bowl.broth.name} — ${formatRupiah(bowl.broth.price)}` : '-'}`,
    `- Mie: ${bowl.noodle ? `${bowl.noodle.name} — ${formatRupiah(bowl.noodle.price)}` : '-'}`,
  ];

  if (toppingEntries.length > 0) {
    lines.push('- Topping:');
    for (const { item, qty } of toppingEntries) {
      const qtyLabel = qty > 1 ? ` ×${qty}` : '';
      lines.push(`  • ${item.name}${qtyLabel} (${formatRupiah(item.price * qty)})`);
    }
  } else {
    lines.push('- Topping: Tanpa topping tambahan');
  }

  lines.push(
    '',
    `Level Pedas: ${spiceLevel}`,
    `Tipe Pesanan: ${orderType}`,
    `TOTAL ESTIMASI: ${formatRupiah(total)}`,
    '',
    'Mohon konfirmasi pesanannya ya, terima kasih!'
  );

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}
