'use client'

import { useState } from 'react'
import { ArrowUpRight, Camera as Instagram, MapPin, Menu, MessageCircle, Sparkles, X } from 'lucide-react'
import {
  createWhatsAppUrl,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
} from '@/lib/studio-data'

const navigation = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#equipo', label: 'Especialistas' },
  { href: '#citas', label: 'Citas' },
  { href: '#preguntas', label: 'Información' },
]

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const whatsappUrl = createWhatsAppUrl(
    'Hola, Jambar Beauty Studio. Me gustaría conocer más sobre sus servicios.',
  )

  return (
    <>
      <div className="topbar">
        <div className="topbar-inner">
          <span>Jambar Beauty Studio</span>
          <span className="topbar-meta">
            <MapPin aria-hidden="true" size={13} />
            Santiago, República Dominicana
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="nav-inner">
          <a className="brand" href="#inicio" aria-label="Jambar Beauty Studio, inicio" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">
              J
              <Sparkles size={12} />
            </span>
            <span className="brand-wordmark">
              Jambar
              <small>BEAUTY STUDIO</small>
            </span>
          </a>

          <nav
            id="site-navigation"
            className={`main-nav${menuOpen ? ' main-nav--open' : ''}`}
            aria-label="Navegación principal"
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              className="header-social"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Instagram de Jambar Beauty Studio, @${INSTAGRAM_HANDLE}`}
            >
              <Instagram aria-hidden="true" size={16} />
              <span>Instagram</span>
            </a>
            <a
              className="header-social"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Escribir a Jambar Beauty Studio por WhatsApp"
            >
              <MessageCircle aria-hidden="true" size={16} />
              <span>WhatsApp</span>
            </a>
            <a className="button button--dark" href="#citas" onClick={closeMenu}>
              Agendar cita
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <button
              className="mobile-menu-button"
              type="button"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              aria-controls="site-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" size={19} /> : <Menu aria-hidden="true" size={19} />}
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
