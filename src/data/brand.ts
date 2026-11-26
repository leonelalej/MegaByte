import type { ImageMetadata } from 'astro';
import type { Category } from './products';
import logoImage from '../assets/brand/logo.jpg';

export type CurrencyCode = 'USD' | 'VES';

export type PaymentMethodCode = 'CASH_USD' | 'ZELLE' | 'PAGO_MOVIL';

export interface BrandColors {
  /** Exact primary brand blue sampled from official 1080×1080 Instagram logo (89.75% fill). */
  readonly primary: '#0071CA';
  /** Secondary reference blue from 640×640 WhatsApp catalog logo backup. */
  readonly primaryCatalogRef: '#0072CA';
  /** Pure crisp white wordmark and high-contrast foreground on primary brand blue. */
  readonly onPrimary: '#FFFFFF';
  /** Recommended 60% clean neutral surface token for Phase 2 60-30-10 architecture. */
  readonly surfaceLight: '#F8FAFC';
  /** Recommended 30% deep technical slate for high-contrast typography and structure. */
  readonly inkDark: '#0F172A';
  /** Conversion accent reserved exclusively for WhatsApp CTAs and availability indicators. */
  readonly whatsappAccent: '#15803D';
}

export interface ScheduleRow {
  readonly days: string;
  readonly hours: string;
}

export interface OpeningHoursSpec {
  readonly dayOfWeek: readonly string[];
  readonly opens: string;
  readonly closes: string;
}

export interface BrandProfile {
  readonly name: string;
  readonly legalDisplayName: string;
  readonly fullName: string;
  readonly tagline: string;
  readonly shortTagline: string;
  readonly logo: ImageMetadata;
  readonly logoAlt: string;
  readonly colors: BrandColors;
  readonly instagram: {
    readonly handle: string;
    readonly username: string;
    readonly url: string;
    readonly followersCount: number;
    readonly postsCount: number;
    readonly rawBio: string;
  };
  readonly contact: {
    readonly whatsappPhone: string;
    readonly whatsappDisplay: string;
    readonly whatsappLocalDisplay: string;
    readonly whatsappShortUrl: string;
    readonly whatsappApiBaseUrl: string;
  };
  readonly location: {
    readonly mall: string;
    readonly fullMallName: string;
    readonly level: string;
    readonly units: string;
    readonly shortAddress: string;
    readonly fullAddress: string;
    readonly city: string;
    readonly state: string;
    readonly country: string;
    readonly countryCode: string;
    readonly areaServed: readonly string[];
    readonly deliveryOptions: readonly string[];
  };
  readonly schedule: {
    readonly summary: string;
    readonly rows: readonly ScheduleRow[];
    readonly schemaOpeningHours: readonly string[];
    readonly openingHoursSpecification: readonly OpeningHoursSpec[];
  };
}

export const BRAND: BrandProfile = {
  name: 'MegaByte',
  legalDisplayName: 'MegaByte Maracaibo',
  fullName: 'MegaByte | Laptops, Tablets y Tecnología',
  tagline: 'Laptops nuevas y refurbished con garantía en Maracaibo',
  shortTagline: 'Laptops en Maracaibo · Nuevas y Refurbished',
  logo: logoImage,
  logoAlt: 'Logo oficial de MegaByte Maracaibo',
  colors: {
    primary: '#0071CA',
    primaryCatalogRef: '#0072CA',
    onPrimary: '#FFFFFF',
    surfaceLight: '#F8FAFC',
    inkDark: '#0F172A',
    whatsappAccent: '#15803D',
  },
  instagram: {
    handle: '@megabyte.mcbo',
    username: 'megabyte.mcbo',
    url: 'https://www.instagram.com/megabyte.mcbo/',
    followersCount: 8795,
    postsCount: 16,
    rawBio: [
      '💻  LAPTOS  Nuevas y Refurbished',
      '📍Gran Bazar - Maracaibo Local ML 2420 / 2419',
      '🕜 Lun - Sab 9:30 am - 5:00 pm',
      '🕜Domingos 9:30 am - 3:00 pm',
      '⬇️ Whatsapp ⬇️',
    ].join('\n'),
  },
  contact: {
    whatsappPhone: '584246904706',
    whatsappDisplay: '+58 424-690-4706',
    whatsappLocalDisplay: '0424-6904706',
    whatsappShortUrl: 'https://wa.me/message/MLIVXINGTA2LJ1',
    whatsappApiBaseUrl: 'https://api.whatsapp.com/send',
  },
  location: {
    mall: 'C.C. Gran Bazar',
    fullMallName: 'Centro Comercial Gran Bazar',
    level: 'Nivel Feria',
    units: 'Locales ML 2419 y ML 2420',
    shortAddress: 'C.C. Gran Bazar, Nivel Feria, Locales ML 2419 y ML 2420',
    fullAddress:
      'Centro Comercial Gran Bazar, Nivel Feria, Locales ML 2419 y ML 2420, Maracaibo, Edo. Zulia, Venezuela',
    city: 'Maracaibo',
    state: 'Zulia',
    country: 'Venezuela',
    countryCode: 'VE',
    areaServed: ['Maracaibo', 'San Francisco', 'Estado Zulia'],
    deliveryOptions: [
      'Retiro inmediato en tienda física (C.C. Gran Bazar)',
      'Delivery coordinado en Maracaibo',
    ],
  },
  schedule: {
    summary: 'Lun a Sáb 9:30 a. m. – 5:00 p. m. · Dom 9:30 a. m. – 3:00 p. m.',
    rows: [
      { days: 'Lunes a Sábado', hours: '9:30 a. m. – 5:00 p. m.' },
      { days: 'Domingos', hours: '9:30 a. m. – 3:00 p. m.' },
    ],
    schemaOpeningHours: ['Mo-Sa 09:30-17:00', 'Su 09:30-15:00'],
    openingHoursSpecification: [
      {
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:30',
        closes: '17:00',
      },
      {
        dayOfWeek: ['Sunday'],
        opens: '09:30',
        closes: '15:00',
      },
    ],
  },
} as const;

export interface SupportedPaymentMethod {
  readonly id: string;
  readonly code: PaymentMethodCode;
  readonly name: string;
  readonly shortLabel: string;
  readonly currency: CurrencyCode;
  readonly badge: string;
  readonly description: string;
  readonly verificationNote: string;
}

export interface CurrencyPolicy {
  readonly primaryCurrency: CurrencyCode;
  readonly localCurrency: CurrencyCode;
  readonly rateReference: 'BCV';
  readonly bcvBadgeLabel: string;
  readonly priceNote: string;
  readonly extraNote: string;
}

export const CURRENCY_POLICY: CurrencyPolicy = {
  primaryCurrency: 'USD',
  localCurrency: 'VES',
  rateReference: 'BCV',
  bcvBadgeLabel: 'Tasa Oficial BCV',
  priceNote:
    'Precios publicados en dólares estadounidenses (USD). Si pagas en bolívares por Pago Móvil, calculamos el monto equivalente a la tasa oficial del BCV vigente del día.',
  extraNote:
    '¿Necesitas combinar métodos de pago o validar disponibilidad antes de venir? Escríbenos directo por WhatsApp.',
} as const;

export const PAYMENT_METHODS: readonly SupportedPaymentMethod[] = [
  {
    id: 'cash-usd',
    code: 'CASH_USD',
    name: 'Efectivo USD',
    shortLabel: 'Efectivo ($)',
    currency: 'USD',
    badge: 'Divisas',
    description:
      'Pago directo en dólares en nuestra tienda del C.C. Gran Bazar o al momento de tu entrega en Maracaibo.',
    verificationNote: 'Confirmación presencial inmediata en tienda o entrega.',
  },
  {
    id: 'zelle',
    code: 'ZELLE',
    name: 'Zelle',
    shortLabel: 'Zelle',
    currency: 'USD',
    badge: 'Transferencia USD',
    description:
      'Transferencia directa en dólares estadounidenses, verificada al instante antes de entregar o despachar tu laptop.',
    verificationNote: 'Validación de titular y comprobante vía WhatsApp.',
  },
  {
    id: 'pago-movil',
    code: 'PAGO_MOVIL',
    name: 'Pago Móvil',
    shortLabel: 'Pago Móvil (BCV)',
    currency: 'VES',
    badge: 'Bs. · Tasa BCV',
    description:
      'Transferencia interbancaria en bolívares liquidada al momento a la tasa oficial del Banco Central de Venezuela (BCV).',
    verificationNote: 'Validación rápida con número de referencia bancaria del día.',
  },
] as const;

export interface HeaderCopy {
  readonly brandTagline: string;
  readonly primaryCtaLabel: string;
  readonly primaryCtaAriaLabel: string;
  readonly navLinks: readonly { readonly label: string; readonly href: string }[];
}

export const HEADER_COPY: HeaderCopy = {
  brandTagline: 'Laptops nuevas y refurbished · C.C. Gran Bazar',
  primaryCtaLabel: 'WhatsApp',
  primaryCtaAriaLabel: 'Consultar disponibilidad por WhatsApp con MegaByte Maracaibo',
  navLinks: [
    { label: 'Catálogo', href: '#catalogo' },
    { label: 'Cómo comprar', href: '#como-comprar' },
    { label: 'Tienda y pagos', href: '#tienda-pagos' },
  ],
} as const;

export interface HeroCopy {
  readonly eyebrow: string;
  readonly headline: string;
  readonly subheadline: string;
  readonly primaryCta: string;
  readonly secondaryCta: string;
  readonly trustLine: string;
  readonly highlights: readonly { readonly value: string; readonly label: string }[];
}

/**
 * Compact above-the-fold StoryBrand hero copy (customer as hero, MegaByte as guide).
 * Intentionally concise so the product catalog remains visible near/above the fold.
 */
export const HERO_COPY: HeroCopy = {
  eyebrow: 'C.C. Gran Bazar, Maracaibo · Nivel Feria, Locales ML 2419 y 2420',
  headline: 'Tu próxima laptop en Maracaibo, lista para entregar hoy.',
  subheadline:
    'Equipos nuevos y refurbished probados para estudio, oficina, diseño y gaming. Precios reales en USD, asesoría directa y garantía en tienda física.',
  primaryCta: 'Explorar catálogo',
  secondaryCta: 'Asesoría por WhatsApp',
  trustLine:
    'Retiro hoy en Gran Bazar · Garantía en tienda · Zelle, Pago Móvil (BCV) y Efectivo USD',
  highlights: [
    { value: '67 equipos', label: 'Inventario verificado en USD' },
    { value: '+8.700', label: 'Seguidores en @megabyte.mcbo' },
    { value: 'Lun–Dom', label: 'Atención presencial y delivery' },
  ],
} as const;

export type TrustIconKey = 'shield-check' | 'map-pin' | 'wallet' | 'message-circle';

export interface TrustPillar {
  readonly id: string;
  readonly iconKey: TrustIconKey;
  readonly title: string;
  readonly description: string;
}

export const TRUST_PILLARS: readonly TrustPillar[] = [
  {
    id: 'warranty',
    iconKey: 'shield-check',
    title: 'Equipos probados con garantía',
    description:
      'Cada laptop nueva o refurbished pasa revisión técnica real antes de salir a vitrina, para que inviertas con tranquilidad.',
  },
  {
    id: 'local-pickup',
    iconKey: 'map-pin',
    title: 'Entrega hoy en Maracaibo',
    description:
      'Retira al instante en C.C. Gran Bazar (Nivel Feria, ML 2419 y 2420) o coordina delivery seguro dentro de la ciudad.',
  },
  {
    id: 'transparent-pricing',
    iconKey: 'wallet',
    title: 'Precios claros en USD y Bs. BCV',
    description:
      'Sin «precio al DM». Conoce el costo real desde el catálogo y paga con Zelle, Efectivo USD o Pago Móvil a tasa oficial BCV.',
  },
  {
    id: 'whatsapp-guidance',
    iconKey: 'message-circle',
    title: 'Asesoría técnica sin presiones',
    description:
      'Dinos si estudias, trabajas o juegas y tu presupuesto: te recomendamos el equipo exacto que rinde mejor para ti.',
  },
] as const;

export interface PurchaseStep {
  readonly step: number;
  readonly title: string;
  readonly description: string;
}

export const HOW_TO_BUY_SECTION = {
  eyebrow: 'Compra simple en 3 pasos',
  heading: 'Llévate tu equipo hoy sin vueltas ni incertidumbre',
  subheading:
    'Filtra por presupuesto o especificaciones, valida existencia en tiempo real por WhatsApp y elige entrega en tienda o delivery.',
  steps: [
    {
      step: 1,
      title: 'Elige tu laptop ideal',
      description:
        'Explora nuestro catálogo por categoría, marca, procesador o presupuesto en USD.',
    },
    {
      step: 2,
      title: 'Confirma por WhatsApp',
      description:
        'Envía tu consulta con un clic. Validamos disponibilidad inmediata, estado del equipo y resolvemos tus dudas.',
    },
    {
      step: 3,
      title: 'Paga y retira con garantía',
      description:
        'Cancela con Zelle, Pago Móvil (tasa BCV) o Efectivo USD y retira en Gran Bazar o recibe por delivery.',
    },
  ] satisfies readonly PurchaseStep[],
} as const;

export interface CategoryEditorial {
  readonly label: Category;
  readonly shortBadge: string;
  readonly summary: string;
}

export const CATEGORY_COPY: Record<Category, CategoryEditorial> = {
  'Empresariales y Ultrabooks': {
    label: 'Empresariales y Ultrabooks',
    shortBadge: 'Corporativo y movilidad',
    summary:
      'Construcción robusta, teclados cómodos y alto rendimiento para oficina, gerencia, programación y trabajo remoto.',
  },
  'Uso Diario y Oficina': {
    label: 'Uso Diario y Oficina',
    shortBadge: 'Productividad equilibrada',
    summary:
      'Rapidez confiable con SSD y memoria DDR4/DDR5 para multitarea, administración, facturación y jornadas continuas.',
  },
  'Estudiantes y Esenciales': {
    label: 'Estudiantes y Esenciales',
    shortBadge: 'Mejor relación precio-valor',
    summary:
      'Equipos accesibles y ágiles para clases virtuales, investigación, suite Office y tareas cotidianas sin gastar de más.',
  },
  'Convertibles y Táctiles': {
    label: 'Convertibles y Táctiles',
    shortBadge: 'Pantalla táctil y versatilidad',
    summary:
      'Displays táctiles y formatos flexibles para presentar proyectos, tomar notas y alternar entre laptop y tablet.',
  },
  'Gaming y Alto Rendimiento': {
    label: 'Gaming y Alto Rendimiento',
    shortBadge: 'Gráficos dedicados RTX / GTX',
    summary:
      'Potencia gráfica dedicada NVIDIA GeForce y procesadores serie H para gaming competitivo, diseño 3D y edición de video.',
  },
} as const;

export const CATALOG_UI_COPY = {
  sectionTitle: 'Catálogo disponible en Maracaibo',
  searchPlaceholder: 'Buscar por modelo, marca, procesador, RAM o SSD (ej. Ryzen 5, 16GB, RTX)...',
  allCategoriesLabel: 'Todas',
  allBrandsLabel: 'Todas las marcas',
  inStockBadge: 'Disponible hoy',
  priceNoteShort: 'USD · Ref. BCV en Bs.',
  cardCtaLabel: 'Consultar equipo',
  modalTitle: 'Consultar disponibilidad por WhatsApp',
  modalSubtitle:
    'Completa tu nombre y apellido para abrir tu mensaje prellenado directo con un asesor de MegaByte.',
  modalFirstNameLabel: 'Nombre',
  modalFirstNamePlaceholder: 'Ej. Carlos',
  modalLastNameLabel: 'Apellido',
  modalLastNamePlaceholder: 'Ej. Mendoza',
  modalSubmitLabel: 'Enviar consulta por WhatsApp',
  modalPreviewLabel: 'Vista previa del mensaje',
  emptyTitle: 'No encontramos laptops con esos filtros',
  emptyDescription:
    'Prueba limpiar los filtros o escríbenos por WhatsApp para recomendarte un equipo disponible en tienda según tu presupuesto.',
  emptyCtaLabel: 'Limpiar filtros',
} as const;

export const FOOTER_COPY = {
  aboutHeading: 'MegaByte Maracaibo',
  aboutText:
    'Laptops nuevas y refurbished seleccionadas y probadas para estudiar, trabajar y jugar. Atención directa en tienda física y delivery en Maracaibo.',
  locationHeading: 'Tienda física y horario',
  paymentsHeading: 'Métodos de pago',
  socialHeading: 'Contacto directo',
  instagramCtaLabel: 'Seguir a @megabyte.mcbo en Instagram',
  whatsappCtaLabel: 'Escribir por WhatsApp',
  copyrightName: 'MegaByte Maracaibo',
  bottomNote:
    'Precios publicados expresados en dólares estadounidenses (USD). Disponibilidad sujeta a confirmación de inventario en tienda.',
} as const;

export const BRAND_VOICE_GUIDELINES = {
  persona: 'Guía técnico cercano, directo y transparente en Maracaibo',
  preferredTerms: [
    'Disponible hoy / Stock en tienda',
    'Nuevas y refurbished certificadas',
    'Precio publicado en USD / Pago Móvil a tasa oficial BCV',
    'Asesoría directa por WhatsApp',
  ],
  avoidTerms: [
    'Precio al DM / Escríbenos para el precio',
    'Somos los líderes indiscutibles',
    'Barato / De remate',
  ],
} as const;

/**
 * Exact WhatsApp inquiry template pattern specified for MegaByte product consultations.
 */
export const WHATSAPP_PRODUCT_MESSAGE_TEMPLATE =
  '¡Hola Megabyte! Mi nombre es [Nombre] [Apellido]. Me interesa el producto: *[Nombre del Producto]* (Precio publicado: $[Precio]). ¿Tienen disponibilidad?';

export interface WhatsAppProductInquiryInput {
  firstName: string;
  lastName: string;
  productName: string;
  priceUsd: number;
}

/**
 * Formats a USD numeric amount without currency symbol so it interpolates cleanly after `$`.
 */
export function formatWhatsAppPriceNumber(priceUsd: number): string {
  const hasDecimals = !Number.isInteger(priceUsd);
  return priceUsd.toLocaleString('en-US', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  });
}

/**
 * Builds the exact pre-filled Spanish WhatsApp inquiry text for a specific laptop.
 */
export function buildProductWhatsAppMessage(input: WhatsAppProductInquiryInput): string {
  const fullName = `${input.firstName.trim()} ${input.lastName.trim()}`
    .replace(/\s+/g, ' ')
    .trim();
  const safeName = fullName || '[Nombre] [Apellido]';
  const safeProduct = input.productName.trim();
  const formattedPrice = formatWhatsAppPriceNumber(input.priceUsd);

  return `¡Hola Megabyte! Mi nombre es ${safeName}. Me interesa el producto: *${safeProduct}* (Precio publicado: $${formattedPrice}). ¿Tienen disponibilidad?`;
}

/**
 * Builds a general WhatsApp consultation message when the user clicks a global header/hero/footer CTA.
 */
export function buildGeneralWhatsAppMessage(contextNote?: string): string {
  const base =
    '¡Hola Megabyte! Estoy viendo su catálogo web y me gustaría asesoría para elegir una laptop.';
  return contextNote?.trim() ? `${base} ${contextNote.trim()}` : base;
}

/**
 * Builds the canonical `https://api.whatsapp.com/send?phone=...&text=...` URL for MegaByte.
 */
export function buildWhatsAppSendUrl(message: string): string {
  return `${BRAND.contact.whatsappApiBaseUrl}?phone=${BRAND.contact.whatsappPhone}&text=${encodeURIComponent(message)}`;
}

/**
 * Convenience helper returning the ready-to-open WhatsApp URL for a product inquiry form submission.
 */
export function buildProductWhatsAppUrl(input: WhatsAppProductInquiryInput): string {
  return buildWhatsAppSendUrl(buildProductWhatsAppMessage(input));
}

export interface SeoMetadata {
  /** <= 60 characters per astro-seo-local rule. */
  readonly title: string;
  /** 145–160 characters per astro-seo-local rule. */
  readonly description: string;
  readonly locale: 'es_VE';
  readonly siteName: string;
  readonly keywords: readonly string[];
  readonly ogType: 'website';
  readonly robots: string;
}

export const SEO_METADATA: SeoMetadata = {
  title: 'MegaByte Mcbo | Laptops Nuevas y Refurbished en Maracaibo',
  description:
    'Laptops nuevas y refurbished en Maracaibo con garantía física. HP, Dell, Lenovo y más en C.C. Gran Bazar. Cotiza por WhatsApp y paga con Zelle o Pago Móvil.',
  locale: 'es_VE',
  siteName: 'MegaByte Maracaibo',
  keywords: [
    'laptops maracaibo',
    'laptops gran bazar maracaibo',
    'megabyte mcbo',
    'laptops refurbished maracaibo',
    'computadoras zulia',
    'laptops zelle pago movil maracaibo',
  ],
  ogType: 'website',
  robots: 'index, follow',
} as const;

/**
 * Generates clean Schema.org `ComputerStore` + `LocalBusiness` JSON-LD payload for `<SeoHead.astro />`.
 */
export function buildLocalBusinessSchema(siteUrl: string, ogImageUrl?: string) {
  const normalizedSiteUrl = siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': ['ComputerStore', 'LocalBusiness'],
    name: BRAND.legalDisplayName,
    alternateName: BRAND.name,
    description: SEO_METADATA.description,
    url: normalizedSiteUrl,
    ...(ogImageUrl ? { image: ogImageUrl } : {}),
    telephone: `+${BRAND.contact.whatsappPhone}`,
    priceRange: '$$',
    currenciesAccepted: 'USD, VES',
    paymentAccepted: 'Cash, Zelle, Pago Móvil',
    sameAs: [BRAND.instagram.url],
    address: {
      '@type': 'PostalAddress',
      streetAddress: BRAND.location.shortAddress,
      addressLocality: BRAND.location.city,
      addressRegion: BRAND.location.state,
      addressCountry: BRAND.location.countryCode,
    },
    areaServed: BRAND.location.areaServed,
    openingHours: BRAND.schedule.schemaOpeningHours,
    openingHoursSpecification: BRAND.schedule.openingHoursSpecification.map((spec) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [...spec.dayOfWeek],
      opens: spec.opens,
      closes: spec.closes,
    })),
  };
}
