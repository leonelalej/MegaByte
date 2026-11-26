import { useEffect, useId, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  HardDrive,
  MemoryStick,
  Monitor,
  Zap,
  ZoomIn,
} from 'lucide-react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { formatUsdPrice } from '../data/products';
import type { CatalogProduct } from './catalog-types';
import { TechBrandIcon, WhatsAppIcon } from './BrandIcons';

export interface HeroShowcaseProps {
  products: CatalogProduct[];
}

type SpecIconKind = 'cpu' | 'ram' | 'storage' | 'gpu' | 'screen';

interface SpotlightSpec {
  kind: SpecIconKind;
  value: string;
}

const AUTO_CYCLE_MS = 5500;

const SLIDE_TRANSITION = {
  duration: 0.24,
  ease: [0.23, 1, 0.32, 1] as const,
};

function extractSpotlightSpecs(specs?: string[]): SpotlightSpec[] {
  if (!specs || specs.length === 0) return [];

  const parsed: SpotlightSpec[] = [];
  for (const raw of specs) {
    const colonIdx = raw.indexOf(':');
    const label = colonIdx > 0 ? raw.slice(0, colonIdx).trim().toLowerCase() : '';
    const value = colonIdx > 0 ? raw.slice(colonIdx + 1).trim() : raw.trim();
    if (!value) continue;

    if (label.includes('procesador')) {
      parsed.push({ kind: 'cpu', value });
    } else if (label.includes('ram')) {
      parsed.push({ kind: 'ram', value });
    } else if (label.includes('almacenamiento')) {
      parsed.push({ kind: 'storage', value });
    } else if (label.includes('gráficos') && /(rtx|gtx|radeon rx|radeon 8)/i.test(value)) {
      parsed.push({ kind: 'gpu', value });
    } else if (label.includes('pantalla')) {
      parsed.push({ kind: 'screen', value });
    }
  }

  return parsed.slice(0, 3);
}

function SpotlightSpecIcon({ kind }: { kind: SpecIconKind }) {
  const cls = 'h-3.5 w-3.5 shrink-0 text-brand-electric';
  switch (kind) {
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'ram':
      return <MemoryStick className={cls} aria-hidden="true" />;
    case 'storage':
      return <HardDrive className={cls} aria-hidden="true" />;
    case 'gpu':
      return <Zap className={cls} aria-hidden="true" />;
    case 'screen':
      return <Monitor className={cls} aria-hidden="true" />;
  }
}

function dispatchCatalogEvent(name: 'megabyte:inspect' | 'megabyte:inquire', productId: string) {
  window.dispatchEvent(new CustomEvent(name, { detail: { productId } }));
}

export function HeroShowcase({ products }: HeroShowcaseProps) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const headingId = useId();
  const items = products.slice(0, 5);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const safeIndex = items.length > 0 ? activeIndex % items.length : 0;
  const activeProduct = items[safeIndex];

  useEffect(() => {
    if (items.length <= 1 || isPaused || shouldReduceMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, AUTO_CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [items.length, isPaused, shouldReduceMotion]);

  if (!activeProduct) return null;

  const spotlightSpecs = extractSpotlightSpecs(activeProduct.specs);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const handleBlurCapture = (event: React.FocusEvent<HTMLDivElement>) => {
    const nextTarget = event.relatedTarget as Node | null;
    if (!nextTarget || !containerRef.current?.contains(nextTarget)) {
      setIsPaused(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={containerRef}
        role="region"
        aria-labelledby={headingId}
        aria-roledescription="carrusel"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={handleBlurCapture}
        className="mb-hero-panel p-4 sm:p-5"
      >
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-surface-hero-border">
          <div className="flex items-center gap-2 min-w-0">
            <span className="mb-live-dot" aria-hidden="true" />
            <span
              id={headingId}
              className="font-display text-xs font-bold uppercase tracking-wider text-brand-electric truncate"
            >
              Vitrina destacada
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="font-mono text-xs font-semibold text-text-on-dark-muted tabular-price mr-1">
              0{safeIndex + 1} / 0{items.length}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Laptop destacada anterior"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-surface-hero-border bg-surface-hero/75 text-text-on-dark hover:border-brand-electric/60 hover:bg-surface-hero active:scale-[0.96] transition-[background-color,border-color,transform] duration-150 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Siguiente laptop destacada"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-surface-hero-border bg-surface-hero/75 text-text-on-dark hover:border-brand-electric/60 hover:bg-surface-hero active:scale-[0.96] transition-[background-color,border-color,transform] duration-150 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-3.5 min-h-[16.5rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeProduct.id}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
              transition={shouldReduceMotion ? { duration: 0.06 } : SLIDE_TRANSITION}
              className="flex flex-col sm:flex-row gap-4 items-stretch"
            >
              <button
                type="button"
                onClick={() => dispatchCatalogEvent('megabyte:inspect', activeProduct.id)}
                aria-label={`Ver ficha técnica de ${activeProduct.name}`}
                className="group relative w-full sm:w-44 md:w-48 aspect-[4/3] sm:aspect-[3/4] shrink-0 overflow-hidden rounded-lg bg-surface-hero/85 p-2 flex items-center justify-center cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-full bg-brand-primary/25 blur-2xl"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 inset-x-6 h-9 rounded-full bg-brand-electric/20 blur-xl"
                />
                <img
                  src={activeProduct.imageSrc}
                  alt={activeProduct.imageAlt}
                  width={activeProduct.imageWidth}
                  height={activeProduct.imageHeight}
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  className="relative z-10 h-full w-full object-contain rounded transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                />
                <span className="pointer-events-none absolute bottom-2 right-2 z-20 inline-flex items-center gap-1 rounded-full bg-surface-hero/90 px-2.5 py-1 text-[11px] font-display font-semibold text-text-on-dark opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-150">
                  <ZoomIn className="h-3 w-3 text-brand-electric" aria-hidden="true" />
                  <span>Ficha</span>
                </span>
              </button>

              <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <TechBrandIcon
                      brand={activeProduct.brand}
                      className="h-4 w-4 text-brand-electric shrink-0"
                    />
                    <span className="font-display font-bold uppercase tracking-wide text-brand-electric">
                      {activeProduct.brand}
                    </span>
                    <span aria-hidden="true" className="text-surface-hero-border">
                      ·
                    </span>
                    <span className="font-medium text-text-on-dark-muted truncate">
                      {activeProduct.category}
                    </span>
                  </div>

                  <h2 className="mt-1.5 font-display text-lg sm:text-xl font-extrabold text-text-on-dark leading-snug line-clamp-2 text-balance">
                    {activeProduct.name}
                  </h2>

                  {spotlightSpecs.length > 0 && (
                    <ul className="mt-2.5 space-y-1.5">
                      {spotlightSpecs.map((spec, idx) => (
                        <li
                          key={`${activeProduct.id}-spec-${idx}`}
                          className="flex items-center gap-2 text-xs sm:text-sm text-text-on-dark-muted min-w-0"
                        >
                          <SpotlightSpecIcon kind={spec.kind} />
                          <span className="truncate">{spec.value}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-3 border-t border-surface-hero-border space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <data
                      value={activeProduct.price}
                      className="tabular-price text-2xl sm:text-3xl font-extrabold text-text-on-dark leading-none"
                    >
                      {formatUsdPrice(activeProduct.price)}
                    </data>
                    <span className="text-xs font-medium text-text-on-dark-muted">
                      USD · Zelle / Pago Móvil
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => dispatchCatalogEvent('megabyte:inquire', activeProduct.id)}
                      className="mb-btn-whatsapp group flex-1 pl-3.5 pr-4 text-xs sm:text-sm whitespace-nowrap"
                    >
                      <WhatsAppIcon
                        variant="mono"
                        className="h-4 w-4 shrink-0 mb-icon-nudge"
                      />
                      <span>Pedir por WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => dispatchCatalogEvent('megabyte:inspect', activeProduct.id)}
                      className="mb-btn-hero-glass pl-3.5 pr-4 text-xs sm:text-sm whitespace-nowrap"
                    >
                      <ZoomIn className="h-4 w-4 shrink-0 text-brand-electric" aria-hidden="true" />
                      <span>Ver ficha</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {items.length > 1 && (
          <div
            role="tablist"
            aria-label="Seleccionar laptop destacada"
            className="mt-3.5 pt-3 border-t border-surface-hero-border flex items-center gap-1.5 sm:gap-2"
          >
            {items.map((item, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Ver ${item.name} (${formatUsdPrice(item.price)})`}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex-1 min-w-0 min-h-11 px-1.5 py-1 rounded-lg flex items-center justify-center xl:justify-start gap-2 transition-[background-color,transform,opacity] duration-150 active:scale-[0.97] cursor-pointer ${
                    isSelected
                      ? 'bg-brand-primary/25 ring-1 ring-brand-electric/70 text-text-on-dark'
                      : 'bg-surface-hero/45 text-text-on-dark-muted hover:bg-surface-hero/80 hover:text-text-on-dark'
                  }`}
                >
                  <img
                    src={item.imageSrc}
                    alt=""
                    width={item.imageWidth}
                    height={item.imageHeight}
                    loading="eager"
                    className="h-7 w-7 rounded object-cover shrink-0"
                  />
                  <span className="hidden xl:block text-[11px] font-display font-semibold truncate">
                    {item.brand}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}

export default HeroShowcase;
