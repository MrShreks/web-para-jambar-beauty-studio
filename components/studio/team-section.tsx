import Image from 'next/image'
import { ArrowUpRight, Camera as Instagram, MessageCircle } from 'lucide-react'
import {
  createWhatsAppUrl,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
} from '@/lib/studio-data'

const specialists = [
  {
    index: '01',
    name: 'Esmeralda Espinal',
    specialty: 'Cabello y cuidado capilar',
    image: '/images/jambar-hair.png',
    alt: 'Atención capilar en un estudio de belleza, con cabello rizado saludable',
    description:
      'Hidratación, tintes, lavados y cuidado personalizado para que tu cabello reciba lo que necesita.',
    tags: ['Cuidado capilar', 'Hidratación', 'Tintes', 'Lavado'],
    serviceId: 'hair-care',
    whatsappMessage:
      'Hola, quisiera reservar un servicio de cabello con Esmeralda Espinal en Jambar Beauty Studio.',
  },
  {
    index: '02',
    name: 'Ambar Rojas',
    specialty: 'Maquillaje, cejas y pestañas',
    image: '/images/jambar-makeup.png',
    alt: 'Maquillaje soft glam en una modelo, realizado en un estudio de belleza',
    description:
      'Maquillaje para tus momentos especiales, diseño de cejas y pestañas para completar tu look.',
    tags: ['Maquillaje', 'Cejas', 'Pestañas'],
    serviceId: 'makeup-social',
    whatsappMessage:
      'Hola, quisiera reservar un servicio de maquillaje, cejas o pestañas con Ambar Rojas en Jambar Beauty Studio.',
  },
]

export function TeamSection({ onBook }: { onBook: (serviceId: string) => void }) {
  return (
    <section className="section team-section" id="equipo" aria-labelledby="team-title">
      <div className="content-width">
        <div className="section-heading">
          <div className="section-heading-copy">
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              Manos expertas, trato cercano
            </p>
            <h2 id="team-title">
              Conoce a quienes
              <br />
              <em>cuidan de ti.</em>
            </h2>
          </div>
          <p className="section-heading-note">
            Dos profesionales, distintas especialidades y una misma intención: que te sientas bien contigo.
          </p>
        </div>

        <div className="artist-grid">
          {specialists.map((specialist) => {
            const whatsappUrl = createWhatsAppUrl(specialist.whatsappMessage)
            return (
              <article className="artist-card" key={specialist.name}>
                <div className="artist-photo-wrap">
                  <Image
                    className="artist-photo"
                    src={specialist.image}
                    alt={specialist.alt}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 820px) 50vw, 25vw"
                  />
                </div>
                <div className="artist-content">
                  <span className="artist-index">JAMBAR · {specialist.index}</span>
                  <p className="eyebrow">
                    <span className="eyebrow-mark" aria-hidden="true" />
                    {specialist.specialty}
                  </p>
                  <h3>{specialist.name}</h3>
                  <p className="artist-description">{specialist.description}</p>
                  <div className="artist-tags" aria-label="Especialidades">
                    {specialist.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="artist-actions">
                    <a
                      className="profile-social"
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`Instagram de Jambar Beauty Studio para ${specialist.name}, @${INSTAGRAM_HANDLE}`}
                    >
                      <Instagram aria-hidden="true" size={15} />
                      Instagram
                    </a>
                    <a
                      className="profile-social"
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`Escribir por WhatsApp para reservar con ${specialist.name}`}
                    >
                      <MessageCircle aria-hidden="true" size={15} />
                      WhatsApp
                    </a>
                  </div>
                  <button
                    className="button button--light artist-book-button"
                    type="button"
                    onClick={() => onBook(specialist.serviceId)}
                  >
                    Reservar con {specialist.name.split(' ')[0]}
                    <ArrowUpRight aria-hidden="true" size={15} />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
