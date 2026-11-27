export type ItemCategory = 'broth' | 'noodle' | 'topping';

export type SpiceLevel = 'Tidak Pedas' | 'Sedang' | 'Pedas Nampol';
export type OrderType = 'Dine-In' | 'Takeaway' | 'Delivery';

export interface MenuItem {
  id: string;
  name: string;
  shortName: string;
  category: ItemCategory;
  categoryLabel: string;
  price: number;
  description: string;
  asset: string;
  /** Center position inside the circular wooden tray (in percentage 0-100) */
  trayPos: { x: number; y: number };
  /** True for the center circular dish of the tray */
  isCenterSlot?: boolean;
}

export interface BowlState {
  broth: MenuItem | null;
  noodle: MenuItem | null;
  toppings: Record<string, number>; // toppingId -> qty (1..3)
}

export const WHATSAPP_NUMBER = '628212345678';

export const SPICE_LEVELS: SpiceLevel[] = ['Tidak Pedas', 'Sedang', 'Pedas Nampol'];
export const ORDER_TYPES: OrderType[] = ['Dine-In', 'Takeaway', 'Delivery'];

const R = 33; // Radial centroid percentage inside the 8 outer wooden wedges
const radialPos = (degClockwiseFromTop: number) => {
  const rad = (degClockwiseFromTop * Math.PI) / 180;
  return {
    x: Number((50 + R * Math.sin(rad)).toFixed(2)),
    y: Number((50 - R * Math.cos(rad)).toFixed(2)),
  };
};

export const MENU_ITEMS: MenuItem[] = [
  // 1. BASE KUAH (3 items — top arc)
  {
    id: 'tori-paitan',
    name: 'Tori Paitan',
    shortName: 'Tori Paitan',
    category: 'broth',
    categoryLabel: 'Base Kuah',
    price: 28000,
    description: 'Kaldu ayam kolagen kental, creamy & gurih',
    asset: '/assets/bowl-tori-paitan.png',
    trayPos: radialPos(337.5),
  },
  {
    id: 'tokyo-shoyu',
    name: 'Tokyo Shoyu',
    shortName: 'Tokyo Shoyu',
    category: 'broth',
    categoryLabel: 'Base Kuah',
    price: 26000,
    description: 'Kaldu kecap asin Jepang bening, ringan & aromatik',
    asset: '/assets/bowl-tokyo-shoyu.png',
    trayPos: radialPos(22.5),
  },
  {
    id: 'spicy-tantan',
    name: 'Spicy Tantan',
    shortName: 'Spicy Tantan',
    category: 'broth',
    categoryLabel: 'Base Kuah',
    price: 30000,
    description: 'Kuah wijen pedas gurih dengan minyak cabai rayu',
    asset: '/assets/bowl-spicy-tantan.png',
    trayPos: radialPos(67.5),
  },

  // 2. JENIS MIE (2 items — lower-right arc)
  {
    id: 'straight-hakata',
    name: 'Straight Hakata',
    shortName: 'Hakata',
    category: 'noodle',
    categoryLabel: 'Jenis Mie',
    price: 10000,
    description: 'Mie lurus tipis, kenyal / firm',
    asset: '/assets/noodle-hakata.png',
    trayPos: radialPos(112.5),
  },
  {
    id: 'curly-sapporo',
    name: 'Curly Sapporo',
    shortName: 'Sapporo',
    category: 'noodle',
    categoryLabel: 'Jenis Mie',
    price: 10000,
    description: 'Mie keriting, menyerap kuah lebih banyak',
    asset: '/assets/noodle-sapporo.png',
    trayPos: radialPos(157.5),
  },

  // 3. TOPPING (4 items — left arc + center circular dish)
  {
    id: 'narutomaki-negi',
    name: 'Narutomaki & Negi',
    shortName: 'Narutomaki',
    category: 'topping',
    categoryLabel: 'Topping',
    price: 6000,
    description: 'Fishcake khas Jepang + irisan daun bawang segar',
    asset: '/assets/topping-narutomaki-negi.png',
    trayPos: radialPos(202.5),
  },
  {
    id: 'crispy-nori',
    name: 'Crispy Nori (2 lbr)',
    shortName: 'Crispy Nori',
    category: 'topping',
    categoryLabel: 'Topping',
    price: 5000,
    description: 'Rumput laut panggang renyah',
    asset: '/assets/topping-nori.png',
    trayPos: radialPos(247.5),
  },
  {
    id: 'aburi-chashu',
    name: 'Aburi Chicken Chashu',
    shortName: 'Chashu',
    category: 'topping',
    categoryLabel: 'Topping',
    price: 14000,
    description: '2 iris daging ayam panggang torch empuk',
    asset: '/assets/topping-chashu.png',
    trayPos: radialPos(292.5),
  },
  {
    id: 'ajitama-egg',
    name: 'Ajitama Egg',
    shortName: 'Ajitama',
    category: 'topping',
    categoryLabel: 'Topping',
    price: 8000,
    description: 'Telur rebus setengah matang marinasi kecap',
    asset: '/assets/topping-ajitama.png',
    trayPos: { x: 50, y: 50 },
    isCenterSlot: true,
  },
];

export const MENU_BY_ID: Record<string, MenuItem> = Object.fromEntries(
  MENU_ITEMS.map((item) => [item.id, item])
);

/** Chef's Recommendation sequence for staggered auto-fill */
export const CHEF_PRESET_IDS = [
  'tori-paitan',
  'curly-sapporo',
  'aburi-chashu',
  'ajitama-egg',
  'crispy-nori',
] as const;
