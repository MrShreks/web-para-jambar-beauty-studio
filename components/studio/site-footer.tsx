import { ArrowUpRight, Camera as Instagram, MessageCircle, Sparkles } from 'lucide-react'
import {
  createWhatsAppUrl,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  STUDIO_PHONE_DISPLAY,
} from '@/lib/studio-data'

export function SiteFooter() {
  const whatsappUrl = createWhatsAppUrl(
    'Hola, Jambar Beauty Studio. Quisiera hacer una consulta sobre sus servicios.',
  )

  return (
    <footer className="site-footer" id="contacto">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="brand" href="#inicio" aria-label="Jambar Beauty Studio, volver al inicio">
            <span className="brand-mark" aria-hidden="true">
              J
              <Sparkles size={12} />
            </span>
            <span className="brand-wordmark">
              Jambar
              <small>BEAUTY STUDIO</small>
            </span>
          </a>
          <p>Tu espacio de belleza en Santiago, República Dominicana. Te esperamos para cuidar cada detalle.</p>
        </div>
        <nav className="footer-links" aria-label="Contacto y redes sociales">
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer noopener">
            <Instagram aria-hidden="true" size={16} />
            @{INSTAGRAM_HANDLE}
            <ArrowUpRight aria-hidden="true" size={13} />
          </a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer noopener">
            <MessageCircle aria-hidden="true" size={16} />
            WhatsApp · {STUDIO_PHONE_DISPLAY}
            <ArrowUpRight aria-hidden="true" size={13} />
          </a>
          <a href="#citas">Solicitar una cita</a>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Jambar Beauty Studio</span>
        <span>Cabello · Maquillaje · Pestañas · Cejas</span>
      </div>
    </footer>
  )
}
