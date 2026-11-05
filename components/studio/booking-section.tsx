'use client'

import { useActionState } from 'react'
import { ArrowRight, CalendarDays, CheckCircle2, Clock3, MessageCircle } from 'lucide-react'
import { createAppointment } from '@/app/actions/appointments'
import {
  createWhatsAppUrl,
  formatServicePrice,
  SERVICE_CATEGORIES,
  SERVICES,
} from '@/lib/studio-data'
import { initialAppointmentActionState } from '@/lib/booking-types'

function getStudioToday() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Santo_Domingo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? ''
  return `${part('year')}-${part('month')}-${part('day')}`
}

export function BookingSection({
  selectedServiceId,
  onServiceChange,
}: {
  selectedServiceId: string
  onServiceChange: (serviceId: string) => void
}) {
  const [state, formAction, isPending] = useActionState(
    createAppointment,
    initialAppointmentActionState,
  )
  const selectedService = SERVICES.find((service) => service.id === selectedServiceId) ?? SERVICES[0]
  const whatsappFallback = createWhatsAppUrl(
    'Hola, Jambar Beauty Studio. Quisiera solicitar una cita.',
  )

  return (
    <section className="booking-section" id="citas" aria-labelledby="booking-title">
      <div className="booking-layout">
        <div className="booking-intro">
          <p className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            Tu próxima cita empieza aquí
          </p>
          <h2 id="booking-title">
            Hagamos espacio
            <br />
            <em>para ti.</em>
          </h2>
          <p className="booking-lede">
            Completa tus datos y el servicio que deseas. El equipo recibirá tu solicitud para confirmar contigo la disponibilidad.
          </p>
          <ol className="booking-steps">
            <li><span className="booking-step-number">1</span> Elige el servicio que te gustaría recibir.</li>
            <li><span className="booking-step-number">2</span> Indica tu día y hora preferidos.</li>
            <li><span className="booking-step-number">3</span> Te contactamos para confirmar.</li>
          </ol>
          <div className="booking-contact">
            <p>¿Prefieres escribir directamente?</p>
            <a href={whatsappFallback} target="_blank" rel="noreferrer noopener">
              <MessageCircle aria-hidden="true" size={17} />
              Hablemos por WhatsApp
            </a>
          </div>
        </div>

        <div className="booking-card">
          <div className="booking-card-heading">
            <div>
              <p className="eyebrow">Solicitud de cita</p>
              <h3>Cuéntanos qué necesitas</h3>
            </div>
            <span className="form-step">EN LÍNEA</span>
          </div>

          <form className="booking-form" action={formAction}>
            <div className="form-honeypot" aria-hidden="true">
              <label htmlFor="website">Deja este campo vacío</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="booking-name">Tu nombre</label>
                <input
                  id="booking-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  minLength={2}
                  maxLength={80}
                  placeholder="Nombre y apellido"
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="booking-phone">Teléfono / WhatsApp</label>
                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={25}
                  placeholder="+1 829 000 0000"
                  required
                />
              </div>
              <div className="form-field form-field--full">
                <label htmlFor="booking-service">Servicio</label>
                <select
                  id="booking-service"
                  name="serviceId"
                  value={selectedService.id}
                  onChange={(event) => onServiceChange(event.target.value)}
                  required
                >
                  {SERVICE_CATEGORIES.map((category) => (
                    <optgroup key={category.id} label={category.label}>
                      {SERVICES.filter((service) => service.category === category.id).map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.name} · {formatServicePrice(service.price)}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
              <div className="selected-service-summary form-field--full" aria-live="polite">
                <span>Te atenderá</span>
                <strong>{selectedService.professional} · {selectedService.name}</strong>
              </div>
              <div className="form-field">
                <label htmlFor="booking-date">
                  <CalendarDays aria-hidden="true" size={14} /> Fecha preferida
                </label>
                <input
                  id="booking-date"
                  name="appointmentDate"
                  type="date"
                  min={getStudioToday()}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="booking-time">
                  <Clock3 aria-hidden="true" size={14} /> Hora preferida
                </label>
                <input id="booking-time" name="appointmentTime" type="time" required />
              </div>
              <div className="form-field form-field--full">
                <label htmlFor="booking-notes">¿Algo más que debamos saber? <span>(opcional)</span></label>
                <textarea
                  id="booking-notes"
                  name="notes"
                  maxLength={500}
                  placeholder="Cuéntanos un detalle sobre el servicio que buscas"
                  rows={3}
                />
              </div>
            </div>

            <label className="consent-row" htmlFor="booking-consent">
              <input id="booking-consent" name="consent" type="checkbox" required />
              <span>Autorizo el uso de estos datos únicamente para gestionar y responder a mi solicitud de cita.</span>
            </label>

            {state.status !== 'idle' && (
              <div
                className={`form-response form-response--${state.status}`}
                role={state.status === 'error' ? 'alert' : 'status'}
                aria-live="polite"
              >
                <p>{state.message}</p>
                {state.whatsappUrl && (
                  <a href={state.whatsappUrl} target="_blank" rel="noreferrer noopener">
                    <MessageCircle aria-hidden="true" size={15} />
                    {state.status === 'success' ? 'Avisar al estudio por WhatsApp' : 'Continuar por WhatsApp'}
                  </a>
                )}
              </div>
            )}

            <button className="button button--rose button--wide" type="submit" disabled={isPending}>
              {isPending ? 'Enviando solicitud…' : 'Enviar solicitud de cita'}
              {isPending ? (
                <span className="button-spinner" aria-hidden="true" />
              ) : (
                <ArrowRight aria-hidden="true" size={16} />
              )}
            </button>
            <p className="form-fineprint">
              Tu cita no queda confirmada hasta que el estudio te contacte.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
