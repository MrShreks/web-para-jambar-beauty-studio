import {
  boolean,
  date,
  integer,
  pgTable,
  text,
  time,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core'
import type { Professional, ServiceCategory } from '@/lib/studio-data'

export const appointments = pgTable('jambar_appointments', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: text('userId').notNull(),
  customerName: text('customer_name').notNull(),
  customerPhone: text('customer_phone').notNull(),
  serviceId: text('service_id').notNull(),
  serviceName: text('service_name').notNull(),
  serviceCategory: text('service_category').$type<ServiceCategory>().notNull(),
  professional: text('professional').$type<Professional>().notNull(),
  servicePrice: integer('service_price'),
  requestedDate: date('requested_date', { mode: 'string' }).notNull(),
  requestedTime: time('requested_time').notNull(),
  notes: text('notes'),
  consent: boolean('consent').notNull().default(true),
  status: text('status').notNull().default('pending'),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
})
