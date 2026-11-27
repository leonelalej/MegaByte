import { useEffect, useId, useRef } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { BRAND, CATALOG_UI_COPY } from '../data/brand';
import { formatUsdPrice } from '../data/products';
import {
  CashUsdIcon,
  GoogleMapsPinIcon,
  PagoMovilIcon,
  TechBrandIcon,
  WhatsAppIcon,
  ZelleIcon,
} from './BrandIcons';
import type { CatalogProduct } from './catalog-types';

export interface ImageLightboxModalProps {
  product: CatalogProduct | null;
  isOpen: boolean;
  onClose: () => void;
  onInquire: (product: CatalogProduct) => void;
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(',');

  return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => !el.hasAttribute('hidden') && el.getAttribute('aria-hidden') !== 'true'
  );
}

function parseSpecItem(spec: string): { label: string | null; value: string } {
  const colonIdx = spec.indexOf(':');
  if (colonIdx > 0 && colonIdx < spec.length - 1) {
    return {
      label: spec.slice(0, colonIdx).trim(),
      value: spec.slice(colonIdx + 1).trim(),
    };
  }
  return { label: null, value: spec.trim() };
}

export function ImageLightboxModal({
  product,
  isOpen,
  onClose,
  onInquire,
}: ImageLightboxModalProps) {
  const titleId = useId();
  const descriptionId = useId();

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  const isModalVisible = Boolean(isOpen && product);

  useEffect(() => {
    if (!isModalVisible) return;

    previousActiveElementRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = window.requestAnimationFrame(() => {
      if (dialogRef.current) {
        dialogRef.current.focus({ preventScroll: true });
      } else {
        closeButtonRef.current?.focus({ preventScroll: true });
      }
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = getFocusableElements(dialogRef.current);
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (
            active === first ||
            active === dialogRef.current ||
            !dialogRef.current.contains(active)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.paddingRight = prevBodyPaddingRight;

      const previousTarget = previousActiveElementRef.current;
      if (previousTarget && previousTarget.isConnected) {
        previousTarget.focus({ preventScroll: true });
      }
    };
  }, [isModalVisible, onClose]);

  if (!isModalVisible || !product) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        aria-hidden="true"
        className="mb-modal-backdrop fixed inset-0 bg-surface-hero/65 transition-opacity duration-150"
      />

      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        aria-label="Cerrar vista ampliada"
        onClick={onClose}
        className="fixed inset-0 cursor-default bg-transparent focus-visible:outline-none active:opacity-100"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        className="mb-modal-panel relative z-10 w-full max-w-4xl max-h-[calc(100dvh-2rem)] sm:max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-contain rounded-2xl border border-border-subtle bg-surface-card shadow-[var(--shadow-modal)] transition-[opacity,transform] duration-150 focus:outline-none"
      >
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          {/* High-Res Image Containment Stage (crisp photo surface, zero nested cards) */}
          <div className="relative flex items-center justify-center p-5 sm:p-6 md:p-8">
            <div className="flex min-h-56 sm:min-h-72 md:min-h-[24rem] w-full items-center justify-center rounded-xl bg-surface-photo p-4 sm:p-6">
              <img
                src={product.imageLargeSrc}
                alt={product.imageAlt}
                width={product.imageWidth}
                height={product.imageHeight}
                decoding="async"
                className="max-h-[38dvh] md:max-h-[66dvh] w-auto max-w-full rounded-xl object-contain"
              />
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Cerrar vista ampliada"
              className="md:hidden absolute top-3 right-3 inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl bg-surface-subtle text-text-primary transition-colors duration-150 hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.96] cursor-pointer"
            >
              <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          {/* Specification & Conversion Column */}
          <div className="flex flex-col justify-between p-6 md:pl-2 md:pr-7 md:py-7">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="inline-flex flex-wrap items-center gap-1.5 text-xs font-semibold text-brand-primary-deep">
                    <TechBrandIcon
                      brand={product.brand}
                      className="h-4 w-4 shrink-0 text-brand-primary"
                    />
                    <span>{product.brand}</span>
                    <span aria-hidden="true" className="text-text-muted">
                      ·
                    </span>
                    <span className="text-brand-accent">{product.category}</span>
                  </div>
                  <h2
                    id={titleId}
                    className="mt-1.5 font-display text-xl sm:text-2xl font-bold leading-tight text-text-primary text-balance break-words"
                  >
                    {product.name}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar vista ampliada"
                  className="hidden md:inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl text-text-muted transition-colors duration-150 hover:bg-surface-hover hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.96] cursor-pointer"
                >
                  <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-whatsapp-text">
                  {product.inStock && (
                    <span className="h-2 w-2 shrink-0 rounded-full bg-whatsapp-brand" aria-hidden="true" />
                  )}
                  <span>{product.inStock ? CATALOG_UI_COPY.inStockBadge : 'Consultar stock'}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted">
                  <ShieldCheck className="h-3.5 w-3.5 text-brand-primary" strokeWidth={2} aria-hidden="true" />
                  <span>Garantía física en tienda</span>
                </span>
              </div>

              <div className="my-4 border-t border-border-subtle" />

              {/* Price Display (flat typography directly on surface, tabular-price on <data>) */}
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="block text-xs font-medium text-text-muted">
                    Precio publicado
                  </span>
                  <data
                    value={product.price}
                    className="tabular-price mt-1 block text-2xl sm:text-3xl font-extrabold leading-none text-text-primary"
                  >
                    {formatUsdPrice(product.price)}
                  </data>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted">
                  <ZelleIcon variant="filled" className="h-3.5 w-3.5 shrink-0" />
                  <PagoMovilIcon variant="filled" className="h-3.5 w-3.5 shrink-0" />
                  <CashUsdIcon variant="filled" className="h-3.5 w-3.5 shrink-0" />
                  <span>USD · Zelle · BCV</span>
                </span>
              </div>

              <p
                id={descriptionId}
                className="mt-4 text-sm leading-relaxed text-text-secondary text-pretty"
              >
                {product.description}
              </p>

              {product.specs && product.specs.length > 0 && (
                <>
                  <div className="my-4 border-t border-border-subtle" />
                  <div>
                    <h3 className="font-display text-xs font-bold uppercase tracking-wider text-text-muted">
                      Especificaciones
                    </h3>
                    <ul className="mt-2 divide-y divide-border-subtle text-sm">
                      {product.specs.map((spec, idx) => {
                        const { label, value } = parseSpecItem(spec);
                        return (
                          <li
                            key={`${product.id}-spec-${idx}`}
                            className="flex items-baseline justify-between gap-4 py-2.5 first:pt-1.5 last:pb-0"
                          >
                            {label ? (
                              <>
                                <span className="shrink-0 font-medium text-text-muted">
                                  {label}
                                </span>
                                <span className="text-right font-medium text-text-primary break-words">
                                  {value}
                                </span>
                              </>
                            ) : (
                              <span className="font-medium text-text-primary break-words">
                                {value}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </>
              )}
            </div>

            {/* Conversion CTA Footer */}
            <div className="mt-6 border-t border-border-subtle pt-4 space-y-3">
              <button
                type="button"
                onClick={() => onInquire(product)}
                className="mb-btn-whatsapp group min-h-11 w-full"
              >
                <WhatsAppIcon
                  variant="mono"
                  className="h-4.5 w-4.5 shrink-0 mb-icon-nudge"
                />
                <span>Consultar por WhatsApp</span>
              </button>

              <div className="flex items-center justify-between gap-2 text-xs text-text-muted">
                <span className="inline-flex items-center gap-1.5 min-w-0">
                  <GoogleMapsPinIcon variant="filled" className="h-4 w-4 shrink-0" />
                  <span className="truncate">{BRAND.location.shortAddress}</span>
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl px-3 font-display font-semibold text-text-secondary transition-colors duration-150 hover:bg-surface-hover hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.98] cursor-pointer"
                >
                  Volver
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ImageLightboxModal;
