import { useId, type SVGProps } from 'react';
import type { PaymentMethodCode } from '../data/brand';
import {
  CASH_USD_SVG,
  DEFAULT_TECH_BRAND_SVG,
  GOOGLE_MAPS_PIN_SVG,
  INSTAGRAM_SVG,
  PAGO_MOVIL_SVG,
  SUPPORTED_TECH_BRANDS,
  TECH_BRAND_SVGS,
  WHATSAPP_SVG,
  ZELLE_SVG,
  normalizeTechBrandKey,
  type TechBrandKey,
} from '../lib/brand-svgs';

export type { TechBrandKey };
export { SUPPORTED_TECH_BRANDS, normalizeTechBrandKey };

export interface WhatsAppIconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  variant?: 'mono' | 'filled';
}

export function WhatsAppIcon({
  variant = 'mono',
  className = 'h-4 w-4 shrink-0',
  'aria-hidden': ariaHidden = true,
  ...rest
}: WhatsAppIconProps) {
  if (variant === 'filled') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={WHATSAPP_SVG.viewBox}
        fill="none"
        className={className}
        aria-hidden={ariaHidden}
        {...rest}
      >
        <circle
          cx={WHATSAPP_SVG.filledCircle.cx}
          cy={WHATSAPP_SVG.filledCircle.cy}
          r={WHATSAPP_SVG.filledCircle.r}
          fill="var(--color-whatsapp-brand, var(--color-whatsapp))"
        />
        <g transform={WHATSAPP_SVG.filledInnerTransform}>
          <path
            d={WHATSAPP_SVG.bubbleRingPath}
            fill="var(--color-text-inverse)"
            fillRule="evenodd"
            clipRule="evenodd"
          />
          <path d={WHATSAPP_SVG.handsetPath} fill="var(--color-text-inverse)" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={WHATSAPP_SVG.viewBox}
      fill="currentColor"
      className={className}
      aria-hidden={ariaHidden}
      {...rest}
    >
      <path d={WHATSAPP_SVG.bubbleRingPath} fillRule="evenodd" clipRule="evenodd" />
      <path d={WHATSAPP_SVG.handsetPath} />
    </svg>
  );
}

export interface InstagramIconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  variant?: 'mono' | 'gradient';
  gradientId?: string;
}

export function InstagramIcon({
  variant = 'mono',
  gradientId,
  className = 'h-4 w-4 shrink-0',
  'aria-hidden': ariaHidden = true,
  ...rest
}: InstagramIconProps) {
  const reactId = useId();
  const safeId = gradientId ?? `mb-ig-grad-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  if (variant === 'gradient') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={INSTAGRAM_SVG.viewBox}
        fill="none"
        className={className}
        aria-hidden={ariaHidden}
        {...rest}
      >
        <defs>
          <radialGradient id={safeId} cx="0.25" cy="1.05" r="1.25">
            {INSTAGRAM_SVG.gradientStops.map((stop) => (
              <stop key={stop.offset} offset={stop.offset} stopColor={stop.color} />
            ))}
          </radialGradient>
        </defs>
        <rect
          x={INSTAGRAM_SVG.badgeRect.x}
          y={INSTAGRAM_SVG.badgeRect.y}
          width={INSTAGRAM_SVG.badgeRect.width}
          height={INSTAGRAM_SVG.badgeRect.height}
          rx={INSTAGRAM_SVG.badgeRect.rx}
          fill={`url(#${safeId})`}
        />
        <rect
          x={INSTAGRAM_SVG.gradientCamera.frame.x}
          y={INSTAGRAM_SVG.gradientCamera.frame.y}
          width={INSTAGRAM_SVG.gradientCamera.frame.width}
          height={INSTAGRAM_SVG.gradientCamera.frame.height}
          rx={INSTAGRAM_SVG.gradientCamera.frame.rx}
          stroke="var(--color-text-inverse)"
          strokeWidth={1.65}
        />
        <circle
          cx={INSTAGRAM_SVG.gradientCamera.lens.cx}
          cy={INSTAGRAM_SVG.gradientCamera.lens.cy}
          r={INSTAGRAM_SVG.gradientCamera.lens.r}
          stroke="var(--color-text-inverse)"
          strokeWidth={1.65}
        />
        <circle
          cx={INSTAGRAM_SVG.gradientCamera.dot.cx}
          cy={INSTAGRAM_SVG.gradientCamera.dot.cy}
          r={INSTAGRAM_SVG.gradientCamera.dot.r}
          fill="var(--color-text-inverse)"
        />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={INSTAGRAM_SVG.viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={ariaHidden}
      {...rest}
    >
      <rect
        x={INSTAGRAM_SVG.monoCamera.frame.x}
        y={INSTAGRAM_SVG.monoCamera.frame.y}
        width={INSTAGRAM_SVG.monoCamera.frame.width}
        height={INSTAGRAM_SVG.monoCamera.frame.height}
        rx={INSTAGRAM_SVG.monoCamera.frame.rx}
      />
      <circle
        cx={INSTAGRAM_SVG.monoCamera.lens.cx}
        cy={INSTAGRAM_SVG.monoCamera.lens.cy}
        r={INSTAGRAM_SVG.monoCamera.lens.r}
      />
      <circle
        cx={INSTAGRAM_SVG.monoCamera.dot.cx}
        cy={INSTAGRAM_SVG.monoCamera.dot.cy}
        r={INSTAGRAM_SVG.monoCamera.dot.r}
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export interface BadgeVariantIconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  variant?: 'filled' | 'mono';
}

export function ZelleIcon({
  variant = 'filled',
  className = 'h-5 w-5 shrink-0',
  'aria-hidden': ariaHidden = true,
  ...rest
}: BadgeVariantIconProps) {
  const isMono = variant === 'mono';
  const strokeColor = isMono ? 'currentColor' : 'var(--color-text-inverse)';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={ZELLE_SVG.viewBox}
      fill="none"
      className={className}
      aria-hidden={ariaHidden}
      {...rest}
    >
      {!isMono && (
        <rect
          x={ZELLE_SVG.badgeRect.x}
          y={ZELLE_SVG.badgeRect.y}
          width={ZELLE_SVG.badgeRect.width}
          height={ZELLE_SVG.badgeRect.height}
          rx={ZELLE_SVG.badgeRect.rx}
          fill="var(--color-zelle, var(--color-brand-primary))"
        />
      )}
      <path
        d={ZELLE_SVG.topTickPath}
        stroke={strokeColor}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <path
        d={ZELLE_SVG.zPath}
        stroke={strokeColor}
        strokeWidth={2.05}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={ZELLE_SVG.bottomTickPath}
        stroke={strokeColor}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PagoMovilIcon({
  variant = 'filled',
  className = 'h-5 w-5 shrink-0',
  'aria-hidden': ariaHidden = true,
  ...rest
}: BadgeVariantIconProps) {
  const isMono = variant === 'mono';
  const fgColor = isMono ? 'currentColor' : 'var(--color-text-inverse)';
  const bgHaloColor = isMono ? 'transparent' : 'var(--color-brand-primary)';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={PAGO_MOVIL_SVG.viewBox}
      fill="none"
      className={className}
      aria-hidden={ariaHidden}
      {...rest}
    >
      {!isMono && (
        <rect
          x={PAGO_MOVIL_SVG.badgeRect.x}
          y={PAGO_MOVIL_SVG.badgeRect.y}
          width={PAGO_MOVIL_SVG.badgeRect.width}
          height={PAGO_MOVIL_SVG.badgeRect.height}
          rx={PAGO_MOVIL_SVG.badgeRect.rx}
          fill="var(--color-brand-primary)"
        />
      )}
      <rect
        x={PAGO_MOVIL_SVG.phoneRect.x}
        y={PAGO_MOVIL_SVG.phoneRect.y}
        width={PAGO_MOVIL_SVG.phoneRect.width}
        height={PAGO_MOVIL_SVG.phoneRect.height}
        rx={PAGO_MOVIL_SVG.phoneRect.rx}
        stroke={fgColor}
        strokeWidth={1.6}
      />
      <path
        d={PAGO_MOVIL_SVG.phoneSpeakerLine}
        stroke={fgColor}
        strokeWidth={1.35}
        strokeLinecap="round"
      />
      <path
        d={PAGO_MOVIL_SVG.phoneHomeLine}
        stroke={fgColor}
        strokeWidth={1.35}
        strokeLinecap="round"
      />
      <path
        d={PAGO_MOVIL_SVG.boltPath}
        fill={fgColor}
        stroke={bgHaloColor}
        strokeWidth={isMono ? 0 : 1.15}
        strokeLinejoin="round"
        paintOrder="stroke"
      />
    </svg>
  );
}

export function CashUsdIcon({
  variant = 'filled',
  className = 'h-5 w-5 shrink-0',
  'aria-hidden': ariaHidden = true,
  ...rest
}: BadgeVariantIconProps) {
  const isMono = variant === 'mono';
  const fgColor = isMono ? 'currentColor' : 'var(--color-text-inverse)';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={CASH_USD_SVG.viewBox}
      fill="none"
      className={className}
      aria-hidden={ariaHidden}
      {...rest}
    >
      {!isMono && (
        <rect
          x={CASH_USD_SVG.badgeRect.x}
          y={CASH_USD_SVG.badgeRect.y}
          width={CASH_USD_SVG.badgeRect.width}
          height={CASH_USD_SVG.badgeRect.height}
          rx={CASH_USD_SVG.badgeRect.rx}
          fill="var(--color-whatsapp)"
        />
      )}
      <rect
        x={CASH_USD_SVG.noteRect.x}
        y={CASH_USD_SVG.noteRect.y}
        width={CASH_USD_SVG.noteRect.width}
        height={CASH_USD_SVG.noteRect.height}
        rx={CASH_USD_SVG.noteRect.rx}
        stroke={fgColor}
        strokeWidth={1.6}
      />
      <circle
        cx={CASH_USD_SVG.leftDot.cx}
        cy={CASH_USD_SVG.leftDot.cy}
        r={CASH_USD_SVG.leftDot.r}
        fill={fgColor}
      />
      <circle
        cx={CASH_USD_SVG.rightDot.cx}
        cy={CASH_USD_SVG.rightDot.cy}
        r={CASH_USD_SVG.rightDot.r}
        fill={fgColor}
      />
      <path
        d={CASH_USD_SVG.dollarStemPath}
        stroke={fgColor}
        strokeWidth={1.45}
        strokeLinecap="round"
      />
      <path
        d={CASH_USD_SVG.dollarSPath}
        stroke={fgColor}
        strokeWidth={1.45}
        strokeLinecap="round"
      />
    </svg>
  );
}

export interface PaymentMethodIconProps extends BadgeVariantIconProps {
  code: PaymentMethodCode;
}

export function PaymentMethodIcon({ code, ...rest }: PaymentMethodIconProps) {
  switch (code) {
    case 'ZELLE':
      return <ZelleIcon {...rest} />;
    case 'PAGO_MOVIL':
      return <PagoMovilIcon {...rest} />;
    case 'CASH_USD':
      return <CashUsdIcon {...rest} />;
  }
}

export function GoogleMapsPinIcon({
  variant = 'filled',
  className = 'h-4 w-4 shrink-0',
  'aria-hidden': ariaHidden = true,
  ...rest
}: BadgeVariantIconProps) {
  const isMono = variant === 'mono';

  if (isMono) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={GOOGLE_MAPS_PIN_SVG.viewBox}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden={ariaHidden}
        {...rest}
      >
        <path d={GOOGLE_MAPS_PIN_SVG.pinPath} />
        <circle
          cx={GOOGLE_MAPS_PIN_SVG.innerRing.cx}
          cy={GOOGLE_MAPS_PIN_SVG.innerRing.cy}
          r={GOOGLE_MAPS_PIN_SVG.innerRing.r}
        />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={GOOGLE_MAPS_PIN_SVG.viewBox}
      fill="none"
      className={className}
      aria-hidden={ariaHidden}
      {...rest}
    >
      <path d={GOOGLE_MAPS_PIN_SVG.pinPath} fill="var(--color-brand-primary)" />
      <circle
        cx={GOOGLE_MAPS_PIN_SVG.innerRing.cx}
        cy={GOOGLE_MAPS_PIN_SVG.innerRing.cy}
        r={GOOGLE_MAPS_PIN_SVG.innerRing.r}
        fill="var(--color-text-inverse)"
      />
      <circle
        cx={GOOGLE_MAPS_PIN_SVG.innerAccentDot.cx}
        cy={GOOGLE_MAPS_PIN_SVG.innerAccentDot.cy}
        r={GOOGLE_MAPS_PIN_SVG.innerAccentDot.r}
        fill="var(--color-brand-electric, var(--color-brand-primary))"
      />
    </svg>
  );
}

export interface TechBrandIconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  brand: string;
}

export function TechBrandIcon({
  brand,
  className = 'h-4 w-4 shrink-0',
  'aria-hidden': ariaHidden = true,
  ...rest
}: TechBrandIconProps) {
  const key = normalizeTechBrandKey(brand);
  const spec = key ? TECH_BRAND_SVGS[key] : DEFAULT_TECH_BRAND_SVG;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={spec.viewBox}
      fill="none"
      className={className}
      aria-hidden={ariaHidden}
      {...rest}
    >
      {spec.rects?.map((rect, idx) => (
        <rect
          key={`r-${idx}`}
          x={rect.x}
          y={rect.y}
          width={rect.width}
          height={rect.height}
          rx={rect.rx}
          fill={rect.fill}
          stroke={rect.stroke}
          strokeWidth={rect.strokeWidth}
        />
      ))}
      {spec.circles?.map((circle, idx) => (
        <circle
          key={`c-${idx}`}
          cx={circle.cx}
          cy={circle.cy}
          r={circle.r}
          fill={circle.fill}
          stroke={circle.stroke}
          strokeWidth={circle.strokeWidth}
        />
      ))}
      {spec.paths.map((path, idx) => (
        <path
          key={`p-${idx}`}
          d={path.d}
          fill={path.fill}
          stroke={path.stroke}
          strokeWidth={path.strokeWidth}
          strokeLinecap={path.strokeLinecap}
          strokeLinejoin={path.strokeLinejoin}
          transform={path.transform}
          fillRule={path.fillRule}
          clipRule={path.fillRule}
        />
      ))}
    </svg>
  );
}

export interface TechBrandBadgeProps {
  brand: string;
  size?: 'sm' | 'md';
  variant?: 'subtle' | 'outline' | 'dark';
  showIcon?: boolean;
  className?: string;
}

export function TechBrandBadge({
  brand,
  size = 'sm',
  variant = 'subtle',
  showIcon = true,
  className = '',
}: TechBrandBadgeProps) {
  const key = normalizeTechBrandKey(brand);
  const label = key ? TECH_BRAND_SVGS[key].displayName : brand;

  const sizeClasses =
    size === 'md'
      ? 'px-3 py-1.5 text-xs gap-2 rounded-lg'
      : 'px-2 py-0.5 text-[11px] gap-1.5 rounded-md';

  const iconSizeClass = size === 'md' ? 'h-4 w-4 shrink-0' : 'h-3.5 w-3.5 shrink-0';

  const variantClasses =
    variant === 'dark'
      ? 'bg-surface-hero-elevated text-text-on-dark border border-surface-hero-border'
      : variant === 'outline'
        ? 'bg-surface-card text-text-primary border border-border-subtle'
        : 'bg-surface-subtle text-text-secondary border border-border-subtle';

  return (
    <span
      className={`inline-flex items-center font-display font-bold tracking-tight whitespace-nowrap ${sizeClasses} ${variantClasses} ${className}`.trim()}
    >
      {showIcon && (
        <TechBrandIcon
          brand={brand}
          className={`${iconSizeClass} ${variant === 'dark' ? 'text-brand-electric' : 'text-brand-primary'}`}
        />
      )}
      <span>{label}</span>
    </span>
  );
}
