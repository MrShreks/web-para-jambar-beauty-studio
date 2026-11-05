import Image from 'next/image'
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react'

export function HeroSection({ onBook }: { onBook: () => void }) {
  return (
    <section className="hero-section" id="inicio" aria-labelledby="hero-title">
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            Belleza con intención · Santiago, RD
          </p>
          <h1 id="hero-title">
            Tu belleza,
            <em>a tu manera.</em>
          </h1>
          <p className="hero-lede">
            Un espacio para cuidar tu cabello, realzar tu mirada y disfrutar un momento solo para ti.
          </p>
          <div className="hero-actions">
            <button className="button button--dark" type="button" onClick={onBook}>
              Reserva tu cita
              <ArrowRight aria-hidden="true" size={16} />
            </button>
            <a className="text-link" href="#servicios">
              Descubre los servicios
              <ArrowDown aria-hidden="true" size={15} />
            </a>
          </div>
          <div className="hero-note">
            <span className="hero-note-mark" aria-hidden="true">
              <Sparkles size={17} />
            </span>
            <span>Dos especialistas. Cada detalle cuenta.</span>
          </div>
        </div>

        <div className="hero-image-wrap">
          <Image
            className="hero-photo"
            src="/images/jambar-hero.png"
            alt="Retrato editorial de una mujer con cabello rizado y maquillaje natural"
            fill
            priority
            sizes="(max-width: 600px) 100vw, (max-width: 820px) 46vw, 48vw"
          />
          <div className="hero-image-overlay" aria-hidden="true" />
          <span className="hero-image-caption">Tu momento de belleza empieza aquí</span>
          <div className="hero-stamp" aria-label="Jambar Beauty Studio">
            <Sparkles aria-hidden="true" size={15} />
            <span>Jambar</span>
            <small>Beauty Studio</small>
          </div>
        </div>
      </div>

      <div className="hero-bottomline">
        <span>Cabello · Maquillaje · Pestañas · Cejas</span>
        <span>
          <Sparkles aria-hidden="true" size={13} />
          Atención personalizada
        </span>
      </div>
    </section>
  )
}
