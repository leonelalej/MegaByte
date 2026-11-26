import { MotionConfig } from 'motion/react';
import { buildGeneralWhatsAppMessage, buildWhatsAppSendUrl } from '../data/brand';
import { WhatsAppIcon } from './BrandIcons';

export function FloatingWhatsApp() {
  const whatsappHref = buildWhatsAppSendUrl(buildGeneralWhatsAppMessage());

  return (
    <MotionConfig reducedMotion="user">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="¿Buscas un modelo? Escríbenos por WhatsApp"
        className="mb-wa-fab group"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none hidden md:inline-flex items-center gap-2 absolute right-full mr-3 px-3.5 py-2 rounded-full bg-surface-hero text-text-on-dark border border-surface-hero-border shadow-popover text-xs font-display font-semibold whitespace-nowrap opacity-0 translate-x-2 transition-[opacity,transform] duration-200 ease-out group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
        >
          <span className="mb-live-dot" aria-hidden="true" />
          <span>¿Buscas un modelo? Escríbenos</span>
        </span>
        <WhatsAppIcon variant="mono" className="h-6 w-6 shrink-0 mb-icon-nudge" />
      </a>
    </MotionConfig>
  );
}

export default FloatingWhatsApp;
