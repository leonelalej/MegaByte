import { buildGeneralWhatsAppMessage, buildWhatsAppSendUrl } from '../data/brand';
import { WhatsAppIcon } from './BrandIcons';

export function FloatingWhatsApp() {
  const whatsappHref = buildWhatsAppSendUrl(buildGeneralWhatsAppMessage());

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-5 right-5 z-30 w-14 h-14 rounded-2xl bg-whatsapp text-text-inverse flex items-center justify-center shadow-lg hover:bg-whatsapp-hover hover:scale-105 active:scale-95 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
    >
      <WhatsAppIcon variant="mono" className="h-7 w-7 shrink-0" />
    </a>
  );
}

export default FloatingWhatsApp;
