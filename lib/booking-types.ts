export type AppointmentActionState = {
  status: 'idle' | 'success' | 'error'
  message: string
  whatsappUrl?: string
}

export const initialAppointmentActionState: AppointmentActionState = {
  status: 'idle',
  message: '',
}
