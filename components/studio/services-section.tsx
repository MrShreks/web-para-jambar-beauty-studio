'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import {
  formatServicePrice,
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
} from '@/lib/studio-data'

export function ServicesSection({ onBook }: { onBook: (serviceId: string) => void }) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('cabello')
  const category = SERVICE_CATEGORIES.find((item) => item.id === activeCategory)!
  const services = SERVICES.filter((service) => service.category === activeCategory)

  return (
    <section className="section services-section" id="servicios" aria-labelledby="services-title">
      <div className="content-width">
        <div className="section-heading">
          <div className="section-heading-copy">
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              Elige tu ritual
            </p>
            <h2 id="services-title">
              Un detalle para ti,
              <br />
              <em>de raíz a pestañas.</em>
            </h2>
          </div>
          <p className="section-heading-note">
            Explora cada categoría, conoce los precios disponibles y reserva directamente con la especialista.
          </p>
        </div>

        <div className="service-switcher" role="group" aria-label="Filtrar servicios por categoría">
          {SERVICE_CATEGORIES.map((item) => {
            const count = SERVICES.filter((service) => service.category === item.id).length
            return (
              <button
                key={item.id}
                className="service-filter"
                type="button"
                aria-pressed={activeCategory === item.id}
                onClick={() => setActiveCategory(item.id)}
              >
                {item.label}
                <span className="service-filter-count" aria-label={`${count} servicios`}>
                  {String(count).padStart(2, '0')}
                </span>
              </button>
            )
          })}
        </div>

        <div className="service-list-meta" aria-live="polite">
          <span>{category.description}</span>
          <span>{services.length} opciones</span>
        </div>

        <div className="service-grid" aria-live="polite">
          {services.map((service, index) => (
            <article className="service-card" key={service.id}>
              <div className="service-card-meta">
                <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="price-chip">{formatServicePrice(service.price)}</span>
              </div>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <div className="service-card-footer">
                <span className="service-professional">
                  Con {service.professional === 'Esmeralda Espinal' ? 'Esmeralda' : 'Ambar'}
                </span>
                <button
                  className="service-book-button"
                  type="button"
                  onClick={() => onBook(service.id)}
                  aria-label={`Reservar ${service.name} con ${service.professional}`}
                >
                  Reservar
                  <ArrowUpRight aria-hidden="true" size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
        {activeCategory === 'cabello' && (
          <p className="service-disclaimer">
            Los servicios capilares se cotizan según lo que tu cabello necesita. Cuéntanos qué buscas al solicitar tu cita.
          </p>
        )}
      </div>
    </section>
  )
}
