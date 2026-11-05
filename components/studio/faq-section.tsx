import { ChevronDown } from 'lucide-react'

const questions = [
  {
    question: '¿Enviar el formulario confirma mi cita?',
    answer:
      'El formulario registra una solicitud con tu servicio, fecha y hora preferidos. El equipo se comunicará contigo para confirmar la disponibilidad; la cita no queda confirmada automáticamente.',
  },
  {
    question: '¿Cómo sé qué servicio de cabello elegir?',
    answer:
      'Puedes seleccionar cuidado capilar personalizado y contarle a Esmeralda qué buscas en el campo de notas. Los servicios de cabello se cotizan según tus necesidades.',
  },
  {
    question: '¿Puedo contactar directamente a cada especialista?',
    answer:
      'Sí. En la sección de especialistas encontrarás accesos a Instagram y a WhatsApp, con un mensaje preparado para Esmeralda o Ambar.',
  },
  {
    question: '¿Qué pasa con mis datos?',
    answer:
      'El nombre, teléfono y detalles de la solicitud se utilizan para gestionar y responder a tu cita. No solicitamos datos de pago en este formulario.',
  },
]

export function FaqSection() {
  return (
    <section className="section faq-section" id="preguntas" aria-labelledby="faq-title">
      <div className="content-width faq-layout">
        <div className="faq-intro">
          <p className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            Antes de reservar
          </p>
          <h2 id="faq-title">
            Todo claro,
            <br />
            <em>sin prisa.</em>
          </h2>
          <p>Resolvemos las dudas más comunes para que puedas elegir el servicio que va contigo.</p>
        </div>
        <div className="faq-list">
          {questions.map((item, index) => (
            <details className="faq-item" key={item.question} open={index === 0}>
              <summary>
                {item.question}
                <ChevronDown aria-hidden="true" size={18} />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
