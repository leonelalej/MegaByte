import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  CATALOG_UI_COPY,
  buildGeneralWhatsAppMessage,
  buildWhatsAppSendUrl,
} from '../data/brand';
import { WhatsAppIcon, normalizeTechBrandKey } from './BrandIcons';
import type { CatalogProduct, CatalogSortOption } from './catalog-types';

const ImageLightboxModal = lazy(() => import('./ImageLightboxModal'));
const WhatsAppInquiryModal = lazy(() => import('./WhatsAppInquiryModal'));

export interface CatalogAppProps {
  products: CatalogProduct[];
  categories: string[];
  brands: string[];
}

type CatalogViewMode = 'grid' | 'list';

const ITEMS_PER_PAGE = 15;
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

function extractCardSpecs(specs?: string[]): string[] {
  if (!specs || specs.length === 0) return [];

  let cpu = '';
  let ram = '';
  let storage = '';
  let gpu = '';
  let screen = '';
  const extras: string[] = [];

  for (const raw of specs) {
    const idx = raw.indexOf(':');
    const label = idx > 0 ? raw.slice(0, idx).trim().toLowerCase() : '';
    const val = idx > 0 ? raw.slice(idx + 1).trim() : raw.trim();
    if (!val) continue;

    if (!cpu && label.includes('procesador')) {
      cpu = val;
    } else if (!ram && (label.includes('ram') || label.includes('memoria'))) {
      ram = val;
    } else if (!storage && (label.includes('almacenamiento') || label.includes('ssd'))) {
      storage = val;
    } else if (
      !gpu &&
      (label.includes('gráficos') || label.includes('graficos')) &&
      /(rtx|gtx|radeon rx|radeon 8)/i.test(val)
    ) {
      gpu = val;
    } else if (!screen && label.includes('pantalla')) {
      screen = /^pantalla\b/i.test(val) ? val : `Pantalla ${val}`;
    } else if (!label.includes('sistema operativo')) {
      extras.push(val);
    }
  }

  const lines: string[] = [];
  if (cpu) lines.push(cpu);

  const highlight = gpu || screen;
  if (highlight) {
    const memoryPair = [ram, storage].filter(Boolean).join(' · ');
    if (memoryPair) lines.push(memoryPair);
    lines.push(highlight);
  } else {
    if (ram) lines.push(ram);
    if (storage) lines.push(storage);
  }

  for (const extra of extras) {
    if (lines.length >= 3) break;
    lines.push(extra);
  }

  return lines.slice(0, 3);
}

function getPaginationTokens(currentPage: number, totalPages: number): Array<number | 'ellipsis'> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const tokens: Array<number | 'ellipsis'> = [1];
  const windowStart = Math.max(2, currentPage - 1);
  const windowEnd = Math.min(totalPages - 1, currentPage + 1);

  if (windowStart > 2) tokens.push('ellipsis');
  for (let page = windowStart; page <= windowEnd; page++) {
    tokens.push(page);
  }
  if (windowEnd < totalPages - 1) tokens.push('ellipsis');
  tokens.push(totalPages);

  return tokens;
}

export function CatalogApp({ products, categories, brands }: CatalogAppProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_CATEGORIES);
  const [selectedBrand, setSelectedBrand] = useState<string>(ALL_BRANDS);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<CatalogSortOption>('featured');
  const [viewMode, setViewMode] = useState<CatalogViewMode>('grid');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [inquiryProduct, setInquiryProduct] = useState<CatalogProduct | null>(null);
  const [lightboxProduct, setLightboxProduct] = useState<CatalogProduct | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToCatalogTop = useCallback(() => {
    const target = sectionRef.current ?? document.getElementById('catalogo');
    if (!target) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  const handleCloseInquiry = useCallback(() => {
    setInquiryProduct(null);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxProduct(null);
  }, []);

  const handleInquireFromLightbox = useCallback((prod: CatalogProduct) => {
    setLightboxProduct(null);
    setInquiryProduct(prod);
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
    const handleSearchEvent = (event: Event) => {
      const custom = event as CustomEvent<{ query?: string }>;
      const nextQuery = typeof custom.detail?.query === 'string' ? custom.detail.query : '';
      setSearchQuery(nextQuery);
      setCurrentPage(1);
    };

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
      setCurrentPage(1);
      scrollToCatalogTop();
    };

    window.addEventListener('megabyte:search', handleSearchEvent);
    window.addEventListener('megabyte:inquire', handleInquireEvent);
    window.addEventListener('megabyte:inspect', handleInspectEvent);
    window.addEventListener('megabyte:filter-brand', handleFilterBrandEvent);

    return () => {
      window.removeEventListener('megabyte:search', handleSearchEvent);
      window.removeEventListener('megabyte:inquire', handleInquireEvent);
      window.removeEventListener('megabyte:inspect', handleInspectEvent);
      window.removeEventListener('megabyte:filter-brand', handleFilterBrandEvent);
    };
  }, [productsById, brandLookup, scrollToCatalogTop]);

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
    searchQuery,
    sortBy,
    searchableIndex,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = useMemo(
    () => filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE),
    [filteredProducts, startIndex]
  );
  const rangeStart = filteredProducts.length === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(startIndex + ITEMS_PER_PAGE, filteredProducts.length);
  const paginationTokens = useMemo(
    () => getPaginationTokens(safePage, totalPages),
    [safePage, totalPages]
  );

  const hasActiveFilters =
    selectedCategory !== ALL_CATEGORIES ||
    selectedBrand !== ALL_BRANDS ||
    searchQuery.trim().length > 0 ||
    sortBy !== 'featured';

  const dispatchSearchSync = (query: string) => {
    window.dispatchEvent(
      new CustomEvent('megabyte:search-sync', { detail: { query } })
    );
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleBrandChange = (brand: string) => {
    setSelectedBrand(brand);
    setCurrentPage(1);
  };

  const handleSortChange = (nextSort: CatalogSortOption) => {
    setSortBy(nextSort);
    setCurrentPage(1);
  };

  const handleLocalSearchChange = (nextQuery: string) => {
    setSearchQuery(nextQuery);
    setCurrentPage(1);
    dispatchSearchSync(nextQuery);
  };

  const handleClearSearch = () => {
    handleLocalSearchChange('');
    searchInputRef.current?.focus();
  };

  const handleResetFilters = () => {
    setSelectedCategory(ALL_CATEGORIES);
    setSelectedBrand(ALL_BRANDS);
    setSearchQuery('');
    setSortBy('featured');
    setCurrentPage(1);
    dispatchSearchSync('');
  };

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.min(Math.max(1, nextPage), totalPages);
    if (clamped === safePage) return;
    setCurrentPage(clamped);
    scrollToCatalogTop();
  };

  const categoryOptions = useMemo(() => [ALL_CATEGORIES, ...categories], [categories]);

  const fallbackWhatsAppHref = buildWhatsAppSendUrl(
    buildGeneralWhatsAppMessage(
      searchQuery.trim() ? `Estaba buscando "${searchQuery.trim()}".` : undefined
    )
  );

  return (
    <>
      <section
        ref={sectionRef}
        id="catalogo"
        aria-labelledby="catalogo-heading"
        className="scroll-mt-20 py-6 sm:py-8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Row 1: Calm, single-row Category Pills (not sticky) */}
          <nav
            aria-label="Filtrar por categoría"
            className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {categoryOptions.map((category) => {
              const isActive = selectedCategory === category;
              const count = categoryCounts.get(category) ?? 0;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  aria-pressed={isActive}
                  className={`shrink-0 inline-flex items-center gap-1.5 min-h-11 px-4 py-2 rounded-full text-xs sm:text-sm font-display font-semibold whitespace-nowrap cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] ${
                    isActive
                      ? 'bg-brand-primary text-text-inverse border border-brand-primary'
                      : 'bg-surface-card border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-interactive hover:bg-surface-hover'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`tabular-price text-xs ${
                      isActive ? 'text-text-inverse/95' : 'text-text-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Row 2: Minimalist Toolbar */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 mt-6 mb-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <h2
                id="catalogo-heading"
                className="inline-flex items-center gap-2.5 font-display text-lg sm:text-xl font-bold text-text-primary text-balance"
              >
                <span
                  className="w-1 h-5 rounded-full bg-brand-primary shrink-0"
                  aria-hidden="true"
                />
                <span>{CATALOG_UI_COPY.sectionTitle}</span>
              </h2>

              <span aria-live="polite" className="text-xs sm:text-sm text-text-muted">
                {filteredProducts.length > 0 ? (
                  <>
                    Mostrando{' '}
                    <span className="tabular-price font-semibold text-text-primary">
                      {rangeStart}–{rangeEnd}
                    </span>{' '}
                    de{' '}
                    <span className="tabular-price font-semibold text-text-primary">
                      {filteredProducts.length}
                    </span>{' '}
                    {filteredProducts.length === 1 ? 'equipo' : 'equipos'}
                    {filteredProducts.length !== products.length && (
                      <span>
                        {' '}
                        (de <span className="tabular-price">{products.length}</span>)
                      </span>
                    )}
                  </>
                ) : (
                  <>
                    <span className="tabular-price font-semibold text-text-primary">0</span> de{' '}
                    <span className="tabular-price font-semibold text-text-primary">
                      {products.length}
                    </span>{' '}
                    equipos
                  </>
                )}
              </span>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 min-h-11 px-2.5 rounded-lg text-xs font-display font-semibold text-brand-primary-deep hover:bg-brand-soft transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Limpiar</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Compact inline search synced with Header */}
              <div className="relative flex-1 min-w-[12rem] sm:flex-initial sm:w-52">
                <label htmlFor="buscar-catalogo" className="sr-only">
                  Buscar laptops por modelo, marca, procesador, RAM o almacenamiento
                </label>
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  id="buscar-catalogo"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleLocalSearchChange(e.target.value)}
                  placeholder="Buscar laptop o spec..."
                  autoComplete="off"
                  className="w-full min-h-11 pl-9 pr-10 py-2 rounded-xl bg-surface-card border border-border-subtle text-base sm:text-sm text-text-primary placeholder:text-text-muted hover:border-border-interactive focus:border-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/25 transition-colors duration-150"
                />
                {searchQuery.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-0.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-11 min-w-11 rounded-xl text-text-muted hover:text-text-primary hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.96] transition-colors duration-150 cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Compact Brand Select */}
              <div className="relative flex-1 min-w-[9.5rem] sm:flex-initial">
                <label htmlFor="marca-catalogo" className="sr-only">
                  Filtrar por marca
                </label>
                <select
                  id="marca-catalogo"
                  value={selectedBrand}
                  onChange={(e) => handleBrandChange(e.target.value)}
                  className="w-full sm:w-44 appearance-none min-h-11 pl-3.5 pr-9 py-2 rounded-xl bg-surface-card border border-border-subtle text-base sm:text-sm font-medium text-text-primary hover:border-border-interactive focus:border-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/25 transition-colors duration-150 cursor-pointer"
                >
                  <option value={ALL_BRANDS}>
                    {CATALOG_UI_COPY.allBrandsLabel} ({brandCounts.get(ALL_BRANDS) ?? products.length})
                  </option>
                  {orderedBrands.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand} ({brandCounts.get(brand) ?? 0})
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted"
                  aria-hidden="true"
                />
              </div>

              {/* Compact Sort Select */}
              <div className="relative flex-1 min-w-[8.5rem] sm:flex-initial">
                <label htmlFor="ordenar-catalogo" className="sr-only">
                  Ordenar equipos
                </label>
                <select
                  id="ordenar-catalogo"
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value as CatalogSortOption)}
                  className="w-full sm:w-40 appearance-none min-h-11 pl-3.5 pr-9 py-2 rounded-xl bg-surface-card border border-border-subtle text-base sm:text-sm font-medium text-text-primary hover:border-border-interactive focus:border-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/25 transition-colors duration-150 cursor-pointer"
                >
                  <option value="featured">Destacados</option>
                  <option value="price-asc">Menor precio</option>
                  <option value="price-desc">Mayor precio</option>
                  <option value="name-asc">A–Z</option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted"
                  aria-hidden="true"
                />
              </div>

              {/* Grid / List View Switcher */}
              <div
                role="group"
                aria-label="Cambiar vista del catálogo"
                className="inline-flex items-center gap-1 shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  aria-label="Vista en cuadrícula"
                  className={`inline-flex items-center justify-center min-h-11 min-w-11 rounded-xl border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-brand-primary text-text-inverse border-brand-primary'
                      : 'bg-surface-card text-text-secondary border-border-subtle hover:text-text-primary hover:border-border-interactive hover:bg-surface-hover'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-pressed={viewMode === 'list'}
                  aria-label="Vista en lista"
                  className={`inline-flex items-center justify-center min-h-11 min-w-11 rounded-xl border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-brand-primary text-text-inverse border-brand-primary'
                      : 'bg-surface-card text-text-secondary border-border-subtle hover:text-text-primary hover:border-border-interactive hover:bg-surface-hover'
                  }`}
                >
                  <List className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {paginatedProducts.length > 0 ? (
            <>
              {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {paginatedProducts.map((product, index) => {
                    const specLines = extractCardSpecs(product.specs);

                    return (
                      <article
                        key={product.id}
                        onClick={() => setLightboxProduct(product)}
                        className="mb-flat-card group flex flex-col overflow-hidden cursor-pointer"
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLightboxProduct(product);
                          }}
                          aria-label={`Ampliar foto y ficha técnica de ${product.name}`}
                          className="relative block aspect-[4/3] w-full bg-surface-photo p-4 overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-primary"
                        >
                          <img
                            src={product.imageSrc}
                            alt={product.imageAlt}
                            width={product.imageWidth}
                            height={product.imageHeight}
                            loading={index < 3 ? 'eager' : 'lazy'}
                            fetchPriority={index < 2 ? 'high' : undefined}
                            decoding="async"
                            className="object-contain w-full h-full transition-transform duration-200 group-hover:scale-[1.03]"
                          />

                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-3 left-3 bg-surface-subtle text-text-secondary text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                          >
                            {product.brand}
                          </span>
                        </button>

                        <div className="p-5 flex flex-1 flex-col">
                          <span className="text-xs font-medium text-text-muted truncate">
                            {product.category}
                          </span>

                          <h3 className="mt-1 font-display text-base font-bold text-text-primary line-clamp-2 leading-snug text-balance">
                            {product.name}
                          </h3>

                          {specLines.length > 0 && (
                            <ul className="mt-2.5 space-y-1 text-xs text-text-secondary">
                              {specLines.map((spec, specIdx) => (
                                <li
                                  key={`${product.id}-spec-${specIdx}`}
                                  className="flex items-center gap-2 min-w-0"
                                >
                                  <span
                                    className="w-1 h-1 rounded-full bg-border-interactive shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span className="truncate">{spec}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          <div className="mt-auto pt-4 border-t border-border-subtle flex items-center justify-between gap-3">
                            <data
                              value={product.price}
                              className="tabular-price text-xl font-extrabold text-brand-primary-deep"
                            >
                              {formatUsdPrice(product.price)}
                            </data>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setInquiryProduct(product);
                              }}
                              aria-label={`Consultar ${product.name} por WhatsApp`}
                              className="mb-btn-whatsapp text-xs sm:text-sm px-3.5 py-2 shrink-0 whitespace-nowrap"
                            >
                              <WhatsAppIcon variant="mono" className="h-4 w-4 shrink-0" />
                              <span>Consultar</span>
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {paginatedProducts.map((product, index) => {
                    const specSummary = extractCardSpecs(product.specs).join(' · ');

                    return (
                      <article
                        key={product.id}
                        onClick={() => setLightboxProduct(product)}
                        className="mb-flat-card group flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-5 p-4 cursor-pointer"
                      >
                        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0 flex-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setLightboxProduct(product);
                            }}
                            aria-label={`Ampliar foto y ficha técnica de ${product.name}`}
                            className="w-24 h-24 sm:w-28 sm:h-24 rounded-xl bg-surface-photo p-2 shrink-0 overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-brand-primary"
                          >
                            <img
                              src={product.imageSrc}
                              alt={product.imageAlt}
                              width={product.imageWidth}
                              height={product.imageHeight}
                              loading={index < 3 ? 'eager' : 'lazy'}
                              fetchPriority={index < 2 ? 'high' : undefined}
                              decoding="async"
                              className="object-contain w-full h-full transition-transform duration-200 group-hover:scale-[1.03]"
                            />
                          </button>

                          <div className="min-w-0 flex-1">
                            <span className="block text-xs font-medium text-text-muted truncate">
                              {product.brand} · {product.category}
                            </span>

                            <h3 className="mt-0.5 font-display text-sm sm:text-base font-bold text-text-primary line-clamp-2 leading-snug text-balance">
                              {product.name}
                            </h3>

                            {specSummary && (
                              <span className="mt-1 block text-xs text-text-secondary truncate">
                                {specSummary}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-border-subtle shrink-0">
                          <data
                            value={product.price}
                            className="tabular-price text-xl font-extrabold text-brand-primary-deep"
                          >
                            {formatUsdPrice(product.price)}
                          </data>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setInquiryProduct(product);
                            }}
                            aria-label={`Consultar ${product.name} por WhatsApp`}
                            className="mb-btn-whatsapp text-xs sm:text-sm px-3.5 py-2 shrink-0 whitespace-nowrap"
                          >
                            <WhatsAppIcon variant="mono" className="h-4 w-4 shrink-0" />
                            <span>Consultar</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* Minimalist Pagination Controls */}
              {totalPages > 1 && (
                <nav
                  aria-label="Paginación del catálogo"
                  className="mt-8 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
                >
                  <button
                    type="button"
                    onClick={() => handlePageChange(safePage - 1)}
                    disabled={safePage <= 1}
                    aria-label="Página anterior"
                    className="inline-flex items-center gap-1.5 min-h-11 px-3.5 rounded-xl bg-surface-card border border-border-subtle text-xs sm:text-sm font-display font-semibold text-text-secondary hover:text-text-primary hover:border-border-interactive hover:bg-surface-hover disabled:opacity-45 disabled:pointer-events-none transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Anterior</span>
                  </button>

                  {paginationTokens.map((token, idx) =>
                    token === 'ellipsis' ? (
                      <span
                        key={`ellipsis-${idx}`}
                        aria-hidden="true"
                        className="inline-flex items-center justify-center min-h-11 min-w-8 text-sm text-text-muted select-none"
                      >
                        …
                      </span>
                    ) : (
                      <button
                        key={token}
                        type="button"
                        onClick={() => handlePageChange(token)}
                        aria-label={`Página ${token}`}
                        aria-current={token === safePage ? 'page' : undefined}
                        className={`inline-flex items-center justify-center min-h-11 min-w-11 px-2.5 rounded-xl text-sm font-display font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] cursor-pointer ${
                          token === safePage
                            ? 'bg-brand-primary text-text-inverse border border-brand-primary'
                            : 'bg-surface-card border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-interactive hover:bg-surface-hover'
                        }`}
                      >
                        <span className="tabular-price">{token}</span>
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    onClick={() => handlePageChange(safePage + 1)}
                    disabled={safePage >= totalPages}
                    aria-label="Página siguiente"
                    className="inline-flex items-center gap-1.5 min-h-11 px-3.5 rounded-xl bg-surface-card border border-border-subtle text-xs sm:text-sm font-display font-semibold text-text-secondary hover:text-text-primary hover:border-border-interactive hover:bg-surface-hover disabled:opacity-45 disabled:pointer-events-none transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] cursor-pointer"
                  >
                    <span>Siguiente</span>
                    <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </nav>
              )}
            </>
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

      {inquiryProduct !== null && (
        <Suspense fallback={null}>
          <WhatsAppInquiryModal
            product={inquiryProduct}
            isOpen={true}
            onClose={handleCloseInquiry}
          />
        </Suspense>
      )}

      {lightboxProduct !== null && (
        <Suspense fallback={null}>
          <ImageLightboxModal
            product={lightboxProduct}
            isOpen={true}
            onClose={handleCloseLightbox}
            onInquire={handleInquireFromLightbox}
          />
        </Suspense>
      )}
    </>
  );
}

export default CatalogApp;
