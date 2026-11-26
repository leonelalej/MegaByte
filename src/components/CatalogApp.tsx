import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpDown,
  Cpu,
  HardDrive,
  MemoryStick,
  Monitor,
  RotateCcw,
  Search,
  Sparkles,
  X,
  Zap,
  ZoomIn,
} from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import {
  CATALOG_UI_COPY,
  buildGeneralWhatsAppMessage,
  buildWhatsAppSendUrl,
} from '../data/brand';
import { TechBrandIcon, WhatsAppIcon, normalizeTechBrandKey } from './BrandIcons';
import type { CatalogProduct, CatalogSortOption } from './catalog-types';
import { ImageLightboxModal } from './ImageLightboxModal';
import { WhatsAppInquiryModal } from './WhatsAppInquiryModal';

export interface CatalogAppProps {
  products: CatalogProduct[];
  categories: string[];
  brands: string[];
}

type PriceTierId = 'all' | 'under-250' | '250-500' | 'over-500';

interface PriceTierOption {
  readonly id: PriceTierId;
  readonly label: string;
  readonly matches: (price: number) => boolean;
}

type CardSpecKind = 'cpu' | 'ram' | 'storage' | 'screen' | 'gpu';

interface CardSpecItem {
  readonly kind: CardSpecKind;
  readonly value: string;
  readonly fullWidth: boolean;
}

const ALL_CATEGORIES = CATALOG_UI_COPY.allCategoriesLabel;
const ALL_BRANDS = 'ALL';

const PREFERRED_BRAND_ORDER = [
  'Apple',
  'Dell',
  'HP',
  'Lenovo',
  'ASUS',
  'Acer',
  'MSI',
  'Microsoft',
] as const;

const PRICE_TIERS: readonly PriceTierOption[] = [
  { id: 'all', label: 'Todos', matches: () => true },
  { id: 'under-250', label: 'Hasta $250', matches: (price) => price <= 250 },
  { id: '250-500', label: '$250–$500', matches: (price) => price > 250 && price <= 500 },
  { id: 'over-500', label: '+$500', matches: (price) => price > 500 },
] as const;

const CARD_ENTRANCE_EASE = [0.23, 1, 0.32, 1] as const;

function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/(\d+)\s+(gb|tb|mb|ghz|mhz)\b/g, '$1$2')
    .trim();
}

function formatUsdPrice(price: number): string {
  const hasDecimals = !Number.isInteger(price);
  return `$${price.toLocaleString('en-US', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}

function extractCardSpecs(specs?: string[]): CardSpecItem[] {
  if (!specs || specs.length === 0) return [];
  const items: CardSpecItem[] = [];

  for (const raw of specs) {
    const idx = raw.indexOf(':');
    const label = idx > 0 ? raw.slice(0, idx).trim().toLowerCase() : '';
    const val = idx > 0 ? raw.slice(idx + 1).trim() : raw.trim();

    if (!val) continue;

    if (label.includes('procesador')) {
      items.push({ kind: 'cpu', value: val, fullWidth: true });
    } else if (label.includes('ram') || label.includes('memoria')) {
      items.push({ kind: 'ram', value: val, fullWidth: false });
    } else if (label.includes('almacenamiento') || label.includes('ssd')) {
      items.push({ kind: 'storage', value: val, fullWidth: false });
    } else if (label.includes('pantalla')) {
      items.push({ kind: 'screen', value: `Pantalla ${val}`, fullWidth: true });
    } else if (
      label.includes('gráficos') &&
      /(rtx|gtx|radeon rx|radeon 8)/i.test(val)
    ) {
      items.push({ kind: 'gpu', value: val, fullWidth: true });
    }
  }

  return items.slice(0, 4);
}

function renderCardSpecIcon(kind: CardSpecKind) {
  switch (kind) {
    case 'cpu':
      return <Cpu className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />;
    case 'ram':
      return <MemoryStick className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />;
    case 'storage':
      return <HardDrive className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />;
    case 'screen':
      return <Monitor className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />;
    case 'gpu':
      return <Zap className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />;
  }
}

export function CatalogApp({ products, categories, brands }: CatalogAppProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_CATEGORIES);
  const [selectedBrand, setSelectedBrand] = useState<string>(ALL_BRANDS);
  const [selectedPriceTier, setSelectedPriceTier] = useState<PriceTierId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<CatalogSortOption>('featured');
  const [inquiryProduct, setInquiryProduct] = useState<CatalogProduct | null>(null);
  const [lightboxProduct, setLightboxProduct] = useState<CatalogProduct | null>(null);
  const [hasHydrated, setHasHydrated] = useState<boolean>(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  const productsById = useMemo(() => {
    const map = new Map<string, CatalogProduct>();
    for (const product of products) {
      map.set(product.id, product);
    }
    return map;
  }, [products]);

  const orderedBrands = useMemo(() => {
    const rank = new Map<string, number>(
      PREFERRED_BRAND_ORDER.map((name, idx) => [name.toLowerCase(), idx])
    );
    return [...brands].sort((a, b) => {
      const rankA = rank.get(a.toLowerCase()) ?? Number.MAX_SAFE_INTEGER;
      const rankB = rank.get(b.toLowerCase()) ?? Number.MAX_SAFE_INTEGER;
      if (rankA !== rankB) return rankA - rankB;
      return a.localeCompare(b, 'es');
    });
  }, [brands]);

  const brandLookup = useMemo(() => {
    const map = new Map<string, string>();
    for (const brand of orderedBrands) {
      map.set(brand.toLowerCase(), brand);
      const normalized = normalizeTechBrandKey(brand);
      if (normalized) map.set(normalized, brand);
    }
    return map;
  }, [orderedBrands]);

  useEffect(() => {
    const handleInquireEvent = (event: Event) => {
      const custom = event as CustomEvent<{ productId?: string }>;
      const productId = custom.detail?.productId;
      if (!productId) return;
      const found = productsById.get(productId);
      if (!found) return;
      setLightboxProduct(null);
      setInquiryProduct(found);
    };

    const handleInspectEvent = (event: Event) => {
      const custom = event as CustomEvent<{ productId?: string }>;
      const productId = custom.detail?.productId;
      if (!productId) return;
      const found = productsById.get(productId);
      if (!found) return;
      setInquiryProduct(null);
      setLightboxProduct(found);
    };

    const handleFilterBrandEvent = (event: Event) => {
      const custom = event as CustomEvent<{ brand?: string }>;
      const rawBrand = custom.detail?.brand?.trim() ?? '';
      const lower = rawBrand.toLowerCase();

      if (!rawBrand || lower === 'all' || lower === 'todas') {
        setSelectedBrand(ALL_BRANDS);
      } else {
        const normalizedKey = normalizeTechBrandKey(rawBrand);
        const resolved =
          brandLookup.get(lower) ??
          (normalizedKey ? brandLookup.get(normalizedKey) : undefined) ??
          rawBrand;
        setSelectedBrand(resolved);
      }

      setSelectedCategory(ALL_CATEGORIES);
      setSelectedPriceTier('all');

      const target = sectionRef.current ?? document.getElementById('catalogo');
      if (target) {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    };

    window.addEventListener('megabyte:inquire', handleInquireEvent);
    window.addEventListener('megabyte:inspect', handleInspectEvent);
    window.addEventListener('megabyte:filter-brand', handleFilterBrandEvent);

    return () => {
      window.removeEventListener('megabyte:inquire', handleInquireEvent);
      window.removeEventListener('megabyte:inspect', handleInspectEvent);
      window.removeEventListener('megabyte:filter-brand', handleFilterBrandEvent);
    };
  }, [productsById, brandLookup]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    counts.set(ALL_CATEGORIES, products.length);
    for (const category of categories) {
      counts.set(category, 0);
    }
    for (const product of products) {
      counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
    }
    return counts;
  }, [products, categories]);

  const brandCounts = useMemo(() => {
    const counts = new Map<string, number>();
    counts.set(ALL_BRANDS, products.length);
    for (const brand of orderedBrands) {
      counts.set(brand, 0);
    }
    for (const product of products) {
      counts.set(product.brand, (counts.get(product.brand) ?? 0) + 1);
    }
    return counts;
  }, [products, orderedBrands]);

  const searchableIndex = useMemo(() => {
    const map = new Map<string, string>();
    for (const product of products) {
      const combined = [
        product.name,
        product.brand,
        product.category,
        product.description,
        ...(product.specs ?? []),
      ].join(' ');
      map.set(product.id, normalizeSearchText(combined));
    }
    return map;
  }, [products]);

  const activePriceTier = useMemo(
    () => PRICE_TIERS.find((tier) => tier.id === selectedPriceTier) ?? PRICE_TIERS[0],
    [selectedPriceTier]
  );

  const filteredProducts = useMemo(() => {
    const normalizedQuery = normalizeSearchText(searchQuery);
    const queryTokens = normalizedQuery ? normalizedQuery.split(/\s+/).filter(Boolean) : [];

    const matched = products.filter((product) => {
      if (selectedCategory !== ALL_CATEGORIES && product.category !== selectedCategory) {
        return false;
      }
      if (selectedBrand !== ALL_BRANDS && product.brand !== selectedBrand) {
        return false;
      }
      if (!activePriceTier.matches(product.price)) {
        return false;
      }
      if (queryTokens.length > 0) {
        const hay = searchableIndex.get(product.id) ?? '';
        for (const token of queryTokens) {
          if (!hay.includes(token)) {
            return false;
          }
        }
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...matched].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...matched].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'name-asc') {
      return [...matched].sort((a, b) => a.name.localeCompare(b.name, 'es'));
    }

    return [...matched].sort((a, b) => {
      const featA = a.featured ? 1 : 0;
      const featB = b.featured ? 1 : 0;
      return featB - featA;
    });
  }, [
    products,
    selectedCategory,
    selectedBrand,
    activePriceTier,
    searchQuery,
    sortBy,
    searchableIndex,
  ]);

  const hasActiveFilters =
    selectedCategory !== ALL_CATEGORIES ||
    selectedBrand !== ALL_BRANDS ||
    selectedPriceTier !== 'all' ||
    searchQuery.trim().length > 0 ||
    sortBy !== 'featured';

  const handleResetFilters = () => {
    setSelectedCategory(ALL_CATEGORIES);
    setSelectedBrand(ALL_BRANDS);
    setSelectedPriceTier('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    searchInputRef.current?.focus();
  };

  const handleToggleBrand = (brand: string) => {
    setSelectedBrand((prev) => (prev === brand ? ALL_BRANDS : brand));
  };

  const categoryOptions = useMemo(() => [ALL_CATEGORIES, ...categories], [categories]);

  const fallbackWhatsAppHref = buildWhatsAppSendUrl(
    buildGeneralWhatsAppMessage(
      searchQuery.trim() ? `Estaba buscando "${searchQuery.trim()}".` : undefined
    )
  );

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        id="catalogo"
        aria-labelledby="catalogo-heading"
        className="scroll-mt-16 py-6 sm:py-8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2
              id="catalogo-heading"
              className="font-display text-xl sm:text-2xl font-bold text-text-primary text-balance"
            >
              {CATALOG_UI_COPY.sectionTitle}
            </h2>

            <div className="flex items-center gap-2.5">
              <span aria-live="polite" className="text-xs sm:text-sm text-text-muted">
                Mostrando{' '}
                <motion.span
                  key={filteredProducts.length}
                  initial={hasHydrated ? { opacity: 0.45, y: -2 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.15, ease: CARD_ENTRANCE_EASE }}
                  className="inline-block font-mono font-bold text-text-primary tabular-price"
                >
                  {filteredProducts.length}
                </motion.span>{' '}
                de{' '}
                <span className="font-mono font-semibold text-text-primary tabular-price">
                  {products.length}
                </span>{' '}
                equipos
              </span>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 min-h-11 px-3 rounded-md text-xs font-display font-semibold text-brand-primary hover:text-brand-primary-hover hover:bg-brand-soft transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Limpiar filtros</span>
                </button>
              )}
            </div>
          </div>

          {/* 3-Row Sticky Filter Dock (Search + Budget + Sort / Categories / Brands) */}
          <div className="md:sticky md:top-16 z-10 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 py-3 bg-bg-primary/95 backdrop-blur-md border-y border-border-subtle mb-5 sm:mb-6 space-y-2.5">
            {/* Row 1: Search Input + Quick Budget Pills + Sort Dropdown */}
            <div className="flex flex-col lg:flex-row lg:items-center gap-2.5">
              <div className="relative flex-1 min-w-0">
                <label htmlFor="buscar-catalogo" className="sr-only">
                  Buscar laptops por modelo, marca, procesador, RAM o almacenamiento
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  id="buscar-catalogo"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={CATALOG_UI_COPY.searchPlaceholder}
                  autoComplete="off"
                  className="scroll-mt-24 w-full min-h-11 pl-10 pr-12 py-2 rounded-md bg-surface-card border border-border-strong text-base sm:text-sm text-text-primary placeholder:text-text-muted hover:border-border-interactive focus:border-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/25 transition-colors duration-150"
                />
                {searchQuery.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-0.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-11 min-w-11 rounded-md text-text-muted hover:text-text-primary hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.96] transition-colors duration-150 cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0">
                {/* Quick Budget / Price Tier Pills */}
                <div
                  role="group"
                  aria-label="Filtrar por rango de presupuesto en USD"
                  className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {PRICE_TIERS.map((tier) => {
                    const isActive = selectedPriceTier === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedPriceTier(tier.id)}
                        aria-pressed={isActive}
                        className={`shrink-0 min-h-11 px-3 py-2 rounded-md text-xs font-display font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] cursor-pointer ${
                          isActive
                            ? 'bg-brand-soft text-brand-primary-deep border border-brand-border'
                            : 'bg-surface-card text-text-secondary border border-border-subtle hover:border-border-interactive hover:bg-surface-hover hover:text-text-primary'
                        }`}
                      >
                        {tier.label}
                      </button>
                    );
                  })}
                </div>

                {/* Sort Select */}
                <div className="relative shrink-0">
                  <label htmlFor="ordenar-catalogo" className="sr-only">
                    Ordenar equipos
                  </label>
                  <ArrowUpDown
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted"
                    aria-hidden="true"
                  />
                  <select
                    id="ordenar-catalogo"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as CatalogSortOption)}
                    className="w-full sm:w-48 min-h-11 pl-9 pr-7 py-2 rounded-md bg-surface-card border border-border-strong text-base sm:text-sm font-medium text-text-primary hover:border-border-interactive focus:border-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/25 transition-colors duration-150 cursor-pointer"
                  >
                    <option value="featured">Destacados primero</option>
                    <option value="price-asc">Precio: menor a mayor</option>
                    <option value="price-desc">Precio: mayor a menor</option>
                    <option value="name-asc">Nombre: A–Z</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Row 2: Animated Category Pills */}
            <nav
              aria-label="Filtrar por categoría"
              className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {categoryOptions.map((category) => {
                const isActive = selectedCategory === category;
                const count = categoryCounts.get(category) ?? 0;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={`relative shrink-0 min-h-11 px-3.5 py-2 rounded-full text-xs sm:text-sm font-display font-semibold whitespace-nowrap cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] ${
                      isActive
                        ? 'border border-transparent'
                        : 'bg-surface-card border border-border-subtle hover:border-border-interactive hover:bg-surface-hover'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="catalog-category-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 480,
                          damping: 36,
                          mass: 0.7,
                        }}
                        className="absolute inset-0 rounded-full bg-brand-primary"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`relative z-10 inline-flex items-center gap-1.5 ${
                        isActive ? 'text-text-inverse' : 'text-text-secondary'
                      }`}
                    >
                      <span>{category}</span>
                      <span
                        className={`font-mono text-xs tabular-price ${
                          isActive ? 'text-text-inverse/85' : 'text-text-muted'
                        }`}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Row 3: Clickable Brand Filter Chips with Real TechBrandIcon Logos */}
            <div
              role="group"
              aria-label="Filtrar por marca"
              className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <button
                type="button"
                onClick={() => setSelectedBrand(ALL_BRANDS)}
                aria-pressed={selectedBrand === ALL_BRANDS}
                className={`shrink-0 inline-flex items-center gap-1.5 min-h-11 px-3.5 py-2 rounded-lg text-xs font-display font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] cursor-pointer ${
                  selectedBrand === ALL_BRANDS
                    ? 'bg-surface-hero text-text-on-dark border border-surface-hero'
                    : 'bg-surface-card text-text-secondary border border-border-subtle hover:border-border-interactive hover:bg-surface-hover hover:text-text-primary'
                }`}
              >
                <span>Todas</span>
                <span
                  className={`font-mono text-[11px] tabular-price ${
                    selectedBrand === ALL_BRANDS ? 'text-text-on-dark-muted' : 'text-text-muted'
                  }`}
                >
                  {brandCounts.get(ALL_BRANDS) ?? products.length}
                </span>
              </button>

              {orderedBrands.map((brand) => {
                const isActive = selectedBrand === brand;
                const count = brandCounts.get(brand) ?? 0;

                return (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => handleToggleBrand(brand)}
                    aria-pressed={isActive}
                    className={`shrink-0 inline-flex items-center gap-2 min-h-11 px-3 py-2 rounded-lg text-xs font-display font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] cursor-pointer ${
                      isActive
                        ? 'bg-surface-hero text-text-on-dark border border-surface-hero'
                        : 'bg-surface-card text-text-secondary border border-border-subtle hover:border-border-interactive hover:bg-surface-hover hover:text-text-primary'
                    }`}
                  >
                    <TechBrandIcon
                      brand={brand}
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? 'text-brand-electric' : 'text-brand-primary'
                      }`}
                    />
                    <span>{brand}</span>
                    <span
                      className={`font-mono text-[11px] tabular-price ${
                        isActive ? 'text-text-on-dark-muted' : 'text-text-muted'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
              {filteredProducts.map((product, index) => {
                const keySpecs = extractCardSpecs(product.specs);

                return (
                  <motion.article
                    key={product.id}
                    initial={hasHydrated ? { opacity: 0, y: 8 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.18,
                      delay: hasHydrated ? Math.min(index, 7) * 0.015 : 0,
                      ease: CARD_ENTRANCE_EASE,
                    }}
                    className="mb-flat-card flex flex-col overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxProduct(product)}
                      aria-label={`Ampliar foto y ficha técnica de ${product.name}`}
                      className="group relative block aspect-[4/3] w-full bg-surface-subtle overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-primary"
                    >
                      <img
                        src={product.imageSrc}
                        alt={product.imageAlt}
                        width={product.imageWidth}
                        height={product.imageHeight}
                        loading={index < 4 ? 'eager' : 'lazy'}
                        fetchPriority={index < 2 ? 'high' : undefined}
                        decoding={index < 4 ? 'sync' : 'async'}
                        className="h-full w-full object-contain p-2 transition-transform duration-300 ease-out group-hover:scale-[1.06]"
                      />

                      {/* Top-left translucent Brand micro-mark (no border/nested card) */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-surface-card/90 backdrop-blur-xs px-2.5 py-1 text-xs font-display font-bold text-text-primary"
                      >
                        <TechBrandIcon
                          brand={product.brand}
                          className="h-3.5 w-3.5 shrink-0 text-brand-primary"
                        />
                        <span>{product.brand}</span>
                      </span>

                      {/* Top-right Featured OR Live Disponible indicator */}
                      {product.featured ? (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-brand-soft/95 backdrop-blur-xs px-2.5 py-1 text-xs font-display font-bold text-brand-primary-deep"
                        >
                          <Sparkles className="h-3 w-3 shrink-0 text-brand-primary" />
                          <span>Destacado</span>
                        </span>
                      ) : (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-surface-card/90 backdrop-blur-xs px-2.5 py-1 text-xs font-semibold text-whatsapp-text"
                        >
                          {product.inStock && <span className="mb-live-dot" />}
                          <span>{product.inStock ? 'Disponible' : 'Consultar'}</span>
                        </span>
                      )}

                      {/* Bottom-right floating Ver ficha zoom pill */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-surface-card/90 backdrop-blur-xs px-2.5 py-1 text-xs font-display font-semibold text-text-primary transition-colors duration-150 group-hover:bg-brand-primary group-hover:text-text-inverse"
                      >
                        <ZoomIn className="h-3.5 w-3.5 shrink-0" />
                        <span>Ver ficha</span>
                      </span>
                    </button>

                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-brand-accent truncate">
                          {product.category}
                        </span>
                        {product.featured && (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-whatsapp-text shrink-0">
                            {product.inStock && <span className="mb-live-dot" aria-hidden="true" />}
                            <span>
                              {product.inStock ? CATALOG_UI_COPY.inStockBadge : 'Consultar'}
                            </span>
                          </span>
                        )}
                      </div>

                      <h3 className="mt-1.5 font-display text-[1.0625rem] font-bold leading-[1.3] text-text-primary line-clamp-2 min-w-0 text-balance">
                        {product.name}
                      </h3>

                      {keySpecs.length > 0 && (
                        <ul className="mt-2.5 grid grid-cols-2 gap-x-2.5 gap-y-1.5 text-xs text-text-secondary">
                          {keySpecs.map((spec, specIdx) => (
                            <li
                              key={`${product.id}-spec-${specIdx}`}
                              className={`flex items-center gap-1.5 min-w-0 ${
                                spec.fullWidth ? 'col-span-2' : 'col-span-1'
                              }`}
                            >
                              {renderCardSpecIcon(spec.kind)}
                              <span className="truncate font-medium">{spec.value}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <p className="mt-2.5 mb-3.5 text-xs sm:text-sm text-text-muted leading-snug line-clamp-2 text-pretty">
                        {product.description}
                      </p>

                      <div className="mt-auto pt-3.5 mb-flat-card-divider space-y-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <data
                            value={product.price}
                            className="tabular-price text-2xl font-extrabold leading-none text-text-primary"
                          >
                            {formatUsdPrice(product.price)}
                          </data>
                          <span className="text-xs font-medium text-text-muted">
                            USD · Zelle · Pago Móvil
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setInquiryProduct(product)}
                          className="mb-btn-whatsapp w-full group pl-3.5 pr-4 text-sm"
                          aria-label={`Consultar o pedir ${product.name} por WhatsApp`}
                        >
                          <WhatsAppIcon
                            variant="mono"
                            className="h-4 w-4 shrink-0 mb-icon-nudge"
                          />
                          <span>Consultar / Pedir</span>
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          ) : (
            <div className="mb-flat-card max-w-lg mx-auto my-8 p-6 sm:p-8 text-center">
              <h3 className="font-display text-lg font-bold text-text-primary">
                {CATALOG_UI_COPY.emptyTitle}
              </h3>
              <p className="mt-2 text-sm text-text-muted leading-relaxed text-pretty">
                {CATALOG_UI_COPY.emptyDescription}
              </p>
              <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mb-btn-primary pl-3.5 pr-4 text-sm"
                >
                  <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{CATALOG_UI_COPY.emptyCtaLabel}</span>
                </button>
                <a
                  href={fallbackWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-btn-whatsapp group pl-3.5 pr-4 text-sm"
                >
                  <WhatsAppIcon
                    variant="mono"
                    className="h-4 w-4 shrink-0 mb-icon-nudge"
                  />
                  <span>Preguntar por WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      <WhatsAppInquiryModal
        product={inquiryProduct}
        isOpen={inquiryProduct !== null}
        onClose={() => setInquiryProduct(null)}
      />

      <ImageLightboxModal
        product={lightboxProduct}
        isOpen={lightboxProduct !== null}
        onClose={() => setLightboxProduct(null)}
        onInquire={(prod) => {
          setLightboxProduct(null);
          setInquiryProduct(prod);
        }}
      />
    </MotionConfig>
  );
}

export default CatalogApp;
