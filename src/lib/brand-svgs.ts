/**
 * Pure vector geometry and brand icon metadata shared between static Astro
 * components and interactive React islands with zero SVG path duplication.
 *
 * All color values strictly reference CSS custom properties defined in
 * src/styles/global.css (no raw hex literals or color functions here).
 */

export const BRAND_ICON_VIEWBOX = '0 0 24 24' as const;

export const WHATSAPP_SVG = {
  viewBox: BRAND_ICON_VIEWBOX,
  /**
   * Authentic WhatsApp speech-bubble ring with pointed bottom-left tail
   * (outer clockwise contour + inner counterclockwise hole).
   */
  bubbleRingPath:
    'M2.05 21.95L3.42 16.9A9.95 9.95 0 1 1 7.33 20.74L2.05 21.95ZM4.35 19.65L7.62 18.96A8.27 8.27 0 1 0 5.2 16.56L4.35 19.65Z',
  /**
   * Classic centered curved telephone receiver inside the WhatsApp speech bubble.
   */
  handsetPath:
    'M9.42 7.42c-.37 0-.72.06-1 .26-.52.47-.94 1.37-.94 2.44 0 1.73.67 3.43 1.77 4.71 1.28 1.1 2.98 1.77 4.71 1.77 1.07 0 1.97-.42 2.44-.94.2-.28.26-.63.26-1 0-.18-.18-.32-.48-.44l-1.4-.56c-.2-.08-.32-.04-.45.12l-.45.54c-.14.16-.32.2-.54.11-1.94-.63-3.06-1.75-3.69-3.69-.09-.22-.05-.4.11-.54l.54-.45c.16-.13.2-.25.12-.45l-.56-1.4c-.12-.3-.26-.48-.44-.48Z',
  /** Filled green badge circle used by floating FAB and brand badges. */
  filledCircle: { cx: 12, cy: 12, r: 11.25 },
  /** Uniform centering scale for the white bubble + handset inside filledCircle. */
  filledInnerTransform: 'translate(12 12) scale(0.70) translate(-12 -12)',
} as const;

export const INSTAGRAM_SVG = {
  viewBox: BRAND_ICON_VIEWBOX,
  badgeRect: { x: 1.5, y: 1.5, width: 21, height: 21, rx: 5.5 },
  gradientCamera: {
    frame: { x: 4.9, y: 4.9, width: 14.2, height: 14.2, rx: 4.1 },
    lens: { cx: 12, cy: 12, r: 3.45 },
    dot: { cx: 15.85, cy: 8.15, r: 0.95 },
  },
  monoCamera: {
    frame: { x: 2.5, y: 2.5, width: 19, height: 19, rx: 5.5 },
    lens: { cx: 12, cy: 12, r: 4.25 },
    dot: { cx: 17.25, cy: 6.75, r: 1.15 },
  },
  gradientStops: [
    { offset: '0%', color: 'var(--color-ig-1, var(--color-warning))' },
    { offset: '38%', color: 'var(--color-ig-2, var(--color-danger))' },
    { offset: '72%', color: 'var(--color-ig-3, var(--color-brand-primary))' },
    { offset: '100%', color: 'var(--color-ig-4, var(--color-brand-primary-deep))' },
  ],
} as const;

export const ZELLE_SVG = {
  viewBox: BRAND_ICON_VIEWBOX,
  badgeRect: { x: 1.5, y: 1.5, width: 21, height: 21, rx: 5.5 },
  topTickPath: 'M12 4.75V7.3',
  zPath: 'M7.35 7.45H16.65L7.35 16.55H16.65',
  bottomTickPath: 'M12 16.7V19.25',
} as const;

export const PAGO_MOVIL_SVG = {
  viewBox: BRAND_ICON_VIEWBOX,
  badgeRect: { x: 1.5, y: 1.5, width: 21, height: 21, rx: 5.5 },
  phoneRect: { x: 5.4, y: 4.75, width: 8.6, height: 14.5, rx: 1.8 },
  phoneSpeakerLine: 'M8.7 6.8H10.7',
  phoneHomeLine: 'M8.8 17.05H10.6',
  boltPath: 'M15.85 6.85L11.75 12.15H14.85L13.75 17.15L18.45 11.25H15.25Z',
} as const;

export const CASH_USD_SVG = {
  viewBox: BRAND_ICON_VIEWBOX,
  badgeRect: { x: 1.5, y: 1.5, width: 21, height: 21, rx: 5.5 },
  noteRect: { x: 4.4, y: 6.7, width: 15.2, height: 10.6, rx: 1.7 },
  leftDot: { cx: 6.9, cy: 12, r: 0.72 },
  rightDot: { cx: 17.1, cy: 12, r: 0.72 },
  dollarStemPath: 'M12 8.45V15.55',
  dollarSPath:
    'M13.65 10.05C13.65 9.38 12.95 9.05 12.05 9.05C11.08 9.05 10.45 9.52 10.45 10.22C10.45 11.12 11.35 11.42 12.12 11.68C13.02 11.98 13.72 12.3 13.72 13.22C13.72 14.05 12.98 14.55 12 14.55C11.02 14.55 10.35 14.12 10.35 13.38',
} as const;

export const GOOGLE_MAPS_PIN_SVG = {
  viewBox: BRAND_ICON_VIEWBOX,
  pinPath:
    'M12 2C7.58 2 4 5.58 4 10C4 15.65 10.72 21.12 11.36 21.62C11.74 21.92 12.26 21.92 12.64 21.62C13.28 21.12 20 15.65 20 10C20 5.58 16.42 2 12 2Z',
  innerRing: { cx: 12, cy: 10, r: 3.15 },
  innerAccentDot: { cx: 12, cy: 10, r: 1.4 },
} as const;

export type TechBrandKey =
  | 'apple'
  | 'dell'
  | 'hp'
  | 'lenovo'
  | 'asus'
  | 'acer'
  | 'msi'
  | 'microsoft';

export interface TechBrandSvgSpec {
  readonly key: TechBrandKey;
  readonly displayName: string;
  readonly viewBox: typeof BRAND_ICON_VIEWBOX;
  readonly paths: readonly {
    readonly d: string;
    readonly fill?: 'currentColor' | 'none';
    readonly stroke?: 'currentColor' | 'none';
    readonly strokeWidth?: number;
    readonly strokeLinecap?: 'round' | 'butt' | 'square';
    readonly strokeLinejoin?: 'round' | 'miter' | 'bevel';
    readonly transform?: string;
    readonly fillRule?: 'evenodd' | 'nonzero';
  }[];
  readonly circles?: readonly {
    readonly cx: number;
    readonly cy: number;
    readonly r: number;
    readonly fill?: 'currentColor' | 'none';
    readonly stroke?: 'currentColor' | 'none';
    readonly strokeWidth?: number;
  }[];
  readonly rects?: readonly {
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
    readonly rx?: number;
    readonly fill?: 'currentColor' | 'none';
    readonly stroke?: 'currentColor' | 'none';
    readonly strokeWidth?: number;
  }[];
}

export const TECH_BRAND_SVGS: Record<TechBrandKey, TechBrandSvgSpec> = {
  apple: {
    key: 'apple',
    displayName: 'Apple',
    viewBox: BRAND_ICON_VIEWBOX,
    paths: [
      {
        d: 'M13.55 3.2C12.45 3.3 11.05 4.0 10.35 4.9C9.75 5.6 9.25 6.7 9.45 7.7C10.65 7.8 11.95 7.1 12.65 6.2C13.35 5.3 13.75 4.2 13.55 3.2Z',
        fill: 'currentColor',
      },
      {
        d: 'M17.05 12.9C17.05 10.6 18.95 9.4 19.05 9.3C17.95 7.7 16.25 7.5 15.65 7.4C14.25 7.3 12.85 8.3 12.15 8.3C11.45 8.3 10.35 7.4 9.15 7.4C7.65 7.4 6.15 8.3 5.45 9.7C3.85 12.5 5.05 16.6 6.55 18.8C7.35 19.9 8.25 21.1 9.45 21.0C10.55 21.0 11.05 20.3 12.45 20.3C13.75 20.3 14.25 21.0 15.45 21.0C16.65 21.0 17.45 19.9 18.15 18.8C19.05 17.5 19.45 16.3 19.45 16.2C19.35 16.2 17.05 15.3 17.05 12.9Z',
        fill: 'currentColor',
      },
    ],
  },
  microsoft: {
    key: 'microsoft',
    displayName: 'Microsoft',
    viewBox: BRAND_ICON_VIEWBOX,
    paths: [],
    rects: [
      { x: 3.2, y: 3.2, width: 8.1, height: 8.1, rx: 0.75, fill: 'currentColor' },
      { x: 12.7, y: 3.2, width: 8.1, height: 8.1, rx: 0.75, fill: 'currentColor' },
      { x: 3.2, y: 12.7, width: 8.1, height: 8.1, rx: 0.75, fill: 'currentColor' },
      { x: 12.7, y: 12.7, width: 8.1, height: 8.1, rx: 0.75, fill: 'currentColor' },
    ],
  },
  hp: {
    key: 'hp',
    displayName: 'HP',
    viewBox: BRAND_ICON_VIEWBOX,
    circles: [{ cx: 12, cy: 12, r: 9.5, fill: 'none', stroke: 'currentColor', strokeWidth: 1.65 }],
    paths: [
      {
        d: 'M10.0 3.6L7.6 16.8M8.6 10.8H11.0C11.8 10.8 12.2 11.4 12.0 12.3L11.2 16.8',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.65,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      },
      {
        d: 'M14.3 10.5L12.6 20.0M14.1 10.8H16.3C17.1 10.8 17.5 11.4 17.3 12.3L16.9 14.6C16.7 15.5 16.0 16.0 15.2 16.0H13.4',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.65,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      },
    ],
  },
  dell: {
    key: 'dell',
    displayName: 'Dell',
    viewBox: BRAND_ICON_VIEWBOX,
    circles: [{ cx: 12, cy: 12, r: 9.6, fill: 'none', stroke: 'currentColor', strokeWidth: 1.65 }],
    paths: [
      {
        d: 'M5.2 9.7H6.7C7.9 9.7 8.5 10.6 8.5 12C8.5 13.4 7.9 14.3 6.7 14.3H5.2Z',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.55,
        strokeLinejoin: 'round',
      },
      {
        d: 'M12.3 9.7H10.0V14.3H12.3M10.0 12H11.9',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.55,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        transform: 'rotate(-28 11.15 12)',
      },
      {
        d: 'M13.8 9.7V14.3H15.8M16.7 9.7V14.3H18.7',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.55,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      },
    ],
  },
  lenovo: {
    key: 'lenovo',
    displayName: 'Lenovo',
    viewBox: BRAND_ICON_VIEWBOX,
    rects: [
      {
        x: 2.2,
        y: 5.6,
        width: 19.6,
        height: 12.8,
        rx: 2.2,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.75,
      },
    ],
    paths: [
      {
        d: 'M5.8 8.8V15.2H9.2',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.75,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      },
      {
        d: 'M15.8 12.1H11.5C11.5 10.4 12.6 9.3 13.8 9.3C15.0 9.3 15.8 10.4 15.8 12.1ZM11.7 13.7C12.3 14.7 13.3 15.0 14.4 14.7C15.0 14.5 15.4 14.2 15.7 13.8',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.45,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        transform: 'rotate(-16 13.6 12)',
      },
      {
        d: 'M18.1 9.5V14.6',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.75,
        strokeLinecap: 'round',
      },
    ],
  },
  asus: {
    key: 'asus',
    displayName: 'ASUS',
    viewBox: BRAND_ICON_VIEWBOX,
    paths: [
      {
        d: 'M3 18.2L9.8 6H14.2L21 18.2H17.2L15.3 14.6H8.7L6.8 18.2ZM10.1 12.1H13.9L12 8.5Z',
        fill: 'currentColor',
        fillRule: 'evenodd',
      },
    ],
  },
  acer: {
    key: 'acer',
    displayName: 'Acer',
    viewBox: BRAND_ICON_VIEWBOX,
    paths: [
      {
        d: 'M7.2 7.2H14.8C16.8 7.2 18.0 8.4 18.0 10.4V16.8H14.4V15.6C13.5 16.5 12.1 17.0 10.4 17.0C7.7 17.0 6.0 15.6 6.0 13.4C6.0 11.1 7.9 10.0 11.0 10.0H14.4V9.7C14.4 9.0 13.9 8.6 12.9 8.6H7.2ZM11.2 12.1C9.9 12.1 9.3 12.5 9.3 13.3C9.3 14.1 10.0 14.6 11.3 14.6C13.0 14.6 14.4 13.7 14.4 12.4V12.1Z',
        fill: 'currentColor',
        fillRule: 'evenodd',
      },
    ],
  },
  msi: {
    key: 'msi',
    displayName: 'MSI',
    viewBox: BRAND_ICON_VIEWBOX,
    paths: [
      {
        d: 'M12 2.6L19.6 5.6V12.2C19.6 16.8 16.2 19.9 12 21.4C7.8 19.9 4.4 16.8 4.4 12.2V5.6Z',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.75,
        strokeLinejoin: 'round',
      },
      {
        d: 'M7.6 15.1V9.3L12 13.1L16.4 9.3V15.1',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.75,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      },
    ],
  },
};

export const DEFAULT_TECH_BRAND_SVG: Omit<TechBrandSvgSpec, 'key' | 'displayName'> = {
  viewBox: BRAND_ICON_VIEWBOX,
  rects: [
    {
      x: 3.5,
      y: 5,
      width: 17,
      height: 11,
      rx: 1.8,
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.75,
    },
  ],
  paths: [
    {
      d: 'M2 18.5H22',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.75,
      strokeLinecap: 'round',
    },
  ],
};

export const SUPPORTED_TECH_BRANDS: readonly TechBrandKey[] = [
  'apple',
  'dell',
  'hp',
  'lenovo',
  'asus',
  'acer',
  'msi',
  'microsoft',
] as const;

export function normalizeTechBrandKey(brand: string): TechBrandKey | null {
  const normalized = brand.trim().toLowerCase();
  if (!normalized) return null;
  if (normalized in TECH_BRAND_SVGS) {
    return normalized as TechBrandKey;
  }
  if (normalized.includes('mac') || normalized.includes('apple')) return 'apple';
  if (normalized.includes('dell')) return 'dell';
  if (normalized === 'hp' || normalized.includes('hewlett')) return 'hp';
  if (normalized.includes('lenovo')) return 'lenovo';
  if (normalized.includes('asus')) return 'asus';
  if (normalized.includes('acer')) return 'acer';
  if (normalized.includes('msi')) return 'msi';
  if (normalized.includes('microsoft') || normalized.includes('surface')) return 'microsoft';
  return null;
}
