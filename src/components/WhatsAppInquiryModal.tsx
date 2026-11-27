import { useEffect, useId, useRef, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, ExternalLink, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  BRAND,
  CATALOG_UI_COPY,
  buildProductWhatsAppMessage,
  buildProductWhatsAppUrl,
} from '../data/brand';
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

export const whatsappInquirySchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, 'Ingresa tu nombre (mínimo 2 caracteres).')
    .max(50, 'El nombre no debe superar los 50 caracteres.'),
  lastName: z
    .string()
    .trim()
    .min(2, 'Ingresa tu apellido (mínimo 2 caracteres).')
    .max(50, 'El apellido no debe superar los 50 caracteres.'),
});

export type WhatsAppInquiryFormValues = z.infer<typeof whatsappInquirySchema>;

export interface WhatsAppInquiryModalProps {
  product: CatalogProduct | null;
  isOpen: boolean;
  onClose: () => void;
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

export function WhatsAppInquiryModal({
  product,
  isOpen,
  onClose,
}: WhatsAppInquiryModalProps) {
  const titleId = useId();
  const descriptionId = useId();
  const firstNameId = useId();
  const lastNameId = useId();
  const firstNameErrorId = useId();
  const lastNameErrorId = useId();

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const firstNameInputRef = useRef<HTMLInputElement | null>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [popupBlocked, setPopupBlocked] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<WhatsAppInquiryFormValues>({
    resolver: zodResolver(whatsappInquirySchema),
    defaultValues: {
      firstName: '',
      lastName: '',
    },
    mode: 'onTouched',
  });

  const watchedFirstName = watch('firstName');
  const watchedLastName = watch('lastName');
  const isModalVisible = Boolean(isOpen && product);

  useEffect(() => {
    setSubmittedUrl(null);
    setPopupBlocked(false);
    reset({ firstName: '', lastName: '' });
  }, [product?.id, isOpen, reset]);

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
      if (firstNameInputRef.current) {
        firstNameInputRef.current.focus({ preventScroll: true });
      } else {
        dialogRef.current?.focus({ preventScroll: true });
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

  const firstNameRegistration = register('firstName');
  const lastNameRegistration = register('lastName');

  const previewMessage = buildProductWhatsAppMessage({
    firstName: watchedFirstName ?? '',
    lastName: watchedLastName ?? '',
    productName: product.name,
    priceUsd: product.price,
  });

  const onSubmit = (values: WhatsAppInquiryFormValues) => {
    const url = buildProductWhatsAppUrl({
      firstName: values.firstName,
      lastName: values.lastName,
      productName: product.name,
      priceUsd: product.price,
    });

    setSubmittedUrl(url);

    const openedWindow = window.open(url, '_blank', 'noopener,noreferrer');
    if (!openedWindow || openedWindow.closed || typeof openedWindow.closed === 'undefined') {
      setPopupBlocked(true);
    } else {
      setPopupBlocked(false);
    }
  };

  const errorEntries = Object.entries(errors).filter(
    (entry): entry is [keyof WhatsAppInquiryFormValues, NonNullable<typeof errors.firstName>] =>
      Boolean(entry[1]?.message)
  );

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
        aria-label="Cerrar ventana de consulta"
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
        className="mb-modal-panel relative z-10 w-full max-w-lg max-h-[calc(100dvh-2rem)] sm:max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-contain rounded-2xl border border-border-subtle bg-surface-card shadow-[var(--shadow-modal)] transition-[opacity,transform] duration-150 focus:outline-none"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-whatsapp-text">
              <WhatsAppIcon variant="filled" className="h-5 w-5 shrink-0" />
              <span>Atención directa · {BRAND.contact.whatsappDisplay}</span>
            </span>
            <h2
              id={titleId}
              className="mt-2 font-display text-lg sm:text-xl font-bold leading-snug text-text-primary text-balance"
            >
              {CATALOG_UI_COPY.modalTitle}
            </h2>
            <p id={descriptionId} className="mt-1 text-sm text-text-muted text-pretty">
              {CATALOG_UI_COPY.modalSubtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl text-text-muted transition-colors duration-150 hover:bg-surface-hover hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.96] cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="border-t border-border-subtle" />

        {/* Selected Product Summary (flat on modal surface, zero nested cards) */}
        <div className="flex items-center gap-4 px-6 py-4">
          <img
            src={product.imageSrc}
            alt={product.imageAlt}
            width={product.imageWidth}
            height={product.imageHeight}
            decoding="async"
            className="h-16 w-20 shrink-0 rounded-xl bg-surface-photo object-contain p-1.5"
          />

          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1.5 truncate text-xs font-semibold text-brand-primary-deep max-w-full">
              <TechBrandIcon
                brand={product.brand}
                className="h-3.5 w-3.5 shrink-0 text-brand-primary"
              />
              <span className="truncate">
                {product.brand} · {product.category}
              </span>
            </span>
            <p className="mt-0.5 font-display text-base font-bold leading-snug text-text-primary line-clamp-2 break-words">
              {product.name}
            </p>
            <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-whatsapp-text">
              {product.inStock && (
                <span className="h-2 w-2 shrink-0 rounded-full bg-whatsapp-brand" aria-hidden="true" />
              )}
              <span>{product.inStock ? CATALOG_UI_COPY.inStockBadge : 'Consultar stock'}</span>
            </span>
          </div>

          <div className="shrink-0 text-right">
            <data
              value={product.price}
              className="tabular-price block text-xl font-extrabold leading-tight text-text-primary"
            >
              {formatUsdPrice(product.price)}
            </data>
            <span className="mt-0.5 block text-xs font-medium text-text-muted">
              {CATALOG_UI_COPY.priceNoteShort}
            </span>
          </div>
        </div>

        <div className="border-t border-border-subtle" />

        {/* RHF + Zod Inquiry Form */}
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="px-6 py-5 space-y-5">
          {submitCount > 0 && errorEntries.length > 0 && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl bg-danger-soft px-4 py-3 text-sm text-danger"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <div>
                <p className="font-semibold">Revisa los campos requeridos:</p>
                <ul className="mt-1 list-disc pl-4 space-y-0.5 text-xs">
                  {errorEntries.map(([field, err]) => (
                    <li key={field}>{err.message}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={firstNameId}
                className="block text-sm font-semibold text-text-primary"
              >
                {CATALOG_UI_COPY.modalFirstNameLabel}
              </label>
              <input
                id={firstNameId}
                type="text"
                autoComplete="given-name"
                maxLength={50}
                placeholder={CATALOG_UI_COPY.modalFirstNamePlaceholder}
                aria-invalid={Boolean(errors.firstName)}
                aria-describedby={errors.firstName ? firstNameErrorId : undefined}
                {...firstNameRegistration}
                ref={(el) => {
                  firstNameRegistration.ref(el);
                  firstNameInputRef.current = el;
                }}
                className={[
                  'mt-1.5 block w-full min-h-11 rounded-xl border bg-surface-card px-3.5 py-2.5 text-base text-text-primary placeholder:text-text-muted/70 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2',
                  errors.firstName
                    ? 'border-danger bg-danger-soft/30 focus-visible:border-danger focus-visible:ring-danger/25'
                    : 'border-border-strong hover:border-border-interactive focus-visible:border-brand-primary focus-visible:ring-brand-primary/25',
                ].join(' ')}
              />
              {errors.firstName && (
                <span
                  id={firstNameErrorId}
                  role="alert"
                  className="mt-1.5 block text-xs font-medium text-danger"
                >
                  {errors.firstName.message}
                </span>
              )}
            </div>

            <div>
              <label
                htmlFor={lastNameId}
                className="block text-sm font-semibold text-text-primary"
              >
                {CATALOG_UI_COPY.modalLastNameLabel}
              </label>
              <input
                id={lastNameId}
                type="text"
                autoComplete="family-name"
                maxLength={50}
                placeholder={CATALOG_UI_COPY.modalLastNamePlaceholder}
                aria-invalid={Boolean(errors.lastName)}
                aria-describedby={errors.lastName ? lastNameErrorId : undefined}
                {...lastNameRegistration}
                className={[
                  'mt-1.5 block w-full min-h-11 rounded-xl border bg-surface-card px-3.5 py-2.5 text-base text-text-primary placeholder:text-text-muted/70 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2',
                  errors.lastName
                    ? 'border-danger bg-danger-soft/30 focus-visible:border-danger focus-visible:ring-danger/25'
                    : 'border-border-strong hover:border-border-interactive focus-visible:border-brand-primary focus-visible:ring-brand-primary/25',
                ].join(' ')}
              />
              {errors.lastName && (
                <span
                  id={lastNameErrorId}
                  role="alert"
                  className="mt-1.5 block text-xs font-medium text-danger"
                >
                  {errors.lastName.message}
                </span>
              )}
            </div>
          </div>

          {/* Live WhatsApp Message Preview (subtle flat surface, no nested card) */}
          <div className="rounded-xl bg-surface-subtle px-4 py-3">
            <span className="block text-xs font-semibold uppercase tracking-wide text-text-muted">
              {CATALOG_UI_COPY.modalPreviewLabel}
            </span>
            <p className="mt-1 text-sm leading-relaxed text-text-secondary break-words">
              {previewMessage}
            </p>
          </div>

          {/* Submit Actions */}
          <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="mb-btn-secondary min-h-11 w-full sm:w-auto"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mb-btn-whatsapp group min-h-11 w-full sm:flex-1 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <WhatsAppIcon variant="mono" className="h-4.5 w-4.5 shrink-0 mb-icon-nudge" />
              <span>{isSubmitting ? 'Abriendo WhatsApp...' : CATALOG_UI_COPY.modalSubmitLabel}</span>
            </button>
          </div>

          {/* Fallback clickable link (essential if popup blocker intercepts window.open) */}
          {submittedUrl && (
            <div
              role="status"
              className={[
                'rounded-xl px-4 py-3 text-sm',
                popupBlocked
                  ? 'bg-warning-soft text-warning'
                  : 'bg-whatsapp-soft text-whatsapp-text',
              ].join(' ')}
            >
              <div className="flex items-start gap-2.5">
                {popupBlocked ? (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                )}
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="font-semibold text-pretty">
                    {popupBlocked
                      ? 'Tu navegador bloqueó la ventana emergente de WhatsApp.'
                      : '¡Consulta lista! Si WhatsApp no abrió automáticamente, usa el enlace directo:'}
                  </p>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-11 font-display text-sm font-bold text-whatsapp-text underline underline-offset-2 transition-opacity duration-150 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp active:scale-[0.98]"
                  >
                    <span>Abrir chat en WhatsApp ahora</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Sleek flat payment & pickup reminder footer (ZERO nested cards) */}
          <div className="border-t border-border-subtle pt-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
              <span className="font-medium text-text-secondary">
                Pagas al retirar o coordinar:
              </span>
              <span className="inline-flex flex-wrap items-center gap-3 font-medium text-text-primary">
                <span className="inline-flex items-center gap-1.5">
                  <ZelleIcon variant="filled" className="h-4 w-4 shrink-0" />
                  <span>Zelle</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <PagoMovilIcon variant="filled" className="h-4 w-4 shrink-0" />
                  <span>Pago Móvil</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CashUsdIcon variant="filled" className="h-4 w-4 shrink-0" />
                  <span>Efectivo USD</span>
                </span>
              </span>
            </div>

            <span className="flex items-center gap-1.5 text-xs text-text-muted">
              <GoogleMapsPinIcon variant="filled" className="h-4 w-4 shrink-0" />
              <span>Retiro hoy en {BRAND.location.shortAddress} · Delivery en Maracaibo.</span>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}

export default WhatsAppInquiryModal;
