'use server'

import { z } from 'zod'
import type { AppointmentActionState } from '@/lib/booking-types'
import { db } from '@/lib/db'
import { appointments } from '@/lib/db/schema'
import { createWhatsAppUrl, SERVICES } from '@/lib/studio-data'

function readText(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value : ''
}

function isValidDate(value: string) {
  const date = new Date(`${value}T00:00:00.000Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
}

function getStudioDate() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Santo_Domingo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? ''
  return `${part('year')}-${part('month')}-${part('day')}`
}

const appointmentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Escribe tu nombre completo.')
    .max(80, 'El nombre debe tener 80 caracteres o menos.'),
  phone: z
    .string()
    .trim()
    .min(8, 'Escribe un teléfono válido con código de país.')
    .max(25, 'El teléfono debe tener 25 caracteres o menos.')
    .regex(/^\+?[0-9][0-9\s().-]*$/, 'Revisa el formato de tu teléfono.'),
  serviceId: z.string().min(1, 'Selecciona un servicio.'),
  appointmentDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Selecciona una fecha válida.')
    .refine(isValidDate, 'Selecciona una fecha válida.'),
  appointmentTime: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Selecciona una hora válida.'),
  notes: z.string().trim().max(500, 'El mensaje debe tener 500 caracteres o menos.'),
  consent: z.string().refine((value) => value === 'on', {
    message: 'Acepta el uso de tus datos para gestionar esta solicitud.',
  }),
})

function createWhatsAppMessage(input: {
  name: string
  phone: string
  serviceName: string
  professional: string
  date: string
  time: string
  notes: string
}) {
  const details = [
    'Hola, Jambar Beauty Studio. Acabo de enviar una solicitud de cita.',
    `Nombre: ${input.name}`,
    `Teléfono: ${input.phone}`,
    `Servicio: ${input.serviceName}`,
    `Profesional: ${input.professional}`,
    `Fecha solicitada: ${input.date}`,
    `Hora solicitada: ${input.time}`,
  ]

  if (input.notes) details.push(`Nota: ${input.notes}`)
  return details.join('\n')
}

export async function createAppointment(
  _previousState: AppointmentActionState,
  formData: FormData,
): Promise<AppointmentActionState> {
  if (readText(formData, 'website').trim()) {
    return {
      status: 'success',
      message: 'Gracias, recibimos tu solicitud. El estudio te contactará para confirmar.',
    }
  }

  const result = appointmentSchema.safeParse({
    name: readText(formData, 'name'),
    phone: readText(formData, 'phone'),
    serviceId: readText(formData, 'serviceId'),
    appointmentDate: readText(formData, 'appointmentDate'),
    appointmentTime: readText(formData, 'appointmentTime'),
    notes: readText(formData, 'notes'),
    consent: readText(formData, 'consent'),
  })

  if (!result.success) {
    return {
      status: 'error',
      message: result.error.issues[0]?.message ?? 'Revisa los datos del formulario.',
    }
  }

  const service = SERVICES.find((item) => item.id === result.data.serviceId)
  if (!service) {
    return { status: 'error', message: 'Selecciona uno de los servicios disponibles.' }
  }

  if (result.data.appointmentDate < getStudioDate()) {
    return { status: 'error', message: 'Elige una fecha de hoy en adelante.' }
  }

  const whatsappUrl = createWhatsAppUrl(
    createWhatsAppMessage({
      name: result.data.name,
      phone: result.data.phone,
      serviceName: service.name,
      professional: service.professional,
      date: result.data.appointmentDate,
      time: result.data.appointmentTime,
      notes: result.data.notes,
    }),
  )

  try {
    await db.insert(appointments).values({
      userId: 'studio:jambar-beauty-studio',
      customerName: result.data.name,
      customerPhone: result.data.phone,
      serviceId: service.id,
      serviceName: service.name,
      serviceCategory: service.category,
      professional: service.professional,
      servicePrice: service.price,
      requestedDate: result.data.appointmentDate,
      requestedTime: result.data.appointmentTime,
      notes: result.data.notes || null,
      consent: true,
      status: 'pending',
    })

    return {
      status: 'success',
      message:
        'Tu solicitud quedó registrada. La cita estará pendiente hasta que el estudio confirme la disponibilidad.',
      whatsappUrl,
    }
  } catch {
    return {
      status: 'error',
      message: 'No pudimos guardar tu solicitud ahora. Puedes enviarla directamente por WhatsApp.',
      whatsappUrl,
    }
  }
}
