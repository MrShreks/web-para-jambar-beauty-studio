export type ServiceCategory = 'cabello' | 'maquillaje' | 'pestanas' | 'cejas'

export type Professional = 'Esmeralda Espinal' | 'Ambar Rojas'

export type StudioService = {
  id: string
  category: ServiceCategory
  name: string
  description: string
  price: number | null
  professional: Professional
}

export const SERVICE_CATEGORIES: {
  id: ServiceCategory
  label: string
  description: string
}[] = [
  {
    id: 'cabello',
    label: 'Cabello',
    description: 'Cuidado capilar pensado para lo que tu cabello necesita.',
  },
  {
    id: 'maquillaje',
    label: 'Maquillaje',
    description: 'Looks para celebrar, brillar y sentirte tú.',
  },
  {
    id: 'pestanas',
    label: 'Pestañas',
    description: 'Miradas que enmarcan tu estilo.',
  },
  {
    id: 'cejas',
    label: 'Cejas',
    description: 'Diseño y definición para resaltar tus facciones.',
  },
]

export const SERVICES: StudioService[] = [
  {
    id: 'hair-care',
    category: 'cabello',
    name: 'Cuidado capilar personalizado',
    description: 'Atención a medida para la textura y las necesidades de tu cabello.',
    price: null,
    professional: 'Esmeralda Espinal',
  },
  {
    id: 'hair-hydration',
    category: 'cabello',
    name: 'Hidratación y nutrición',
    description: 'Un ritual para devolver suavidad, brillo y movimiento.',
    price: null,
    professional: 'Esmeralda Espinal',
  },
  {
    id: 'hair-color',
    category: 'cabello',
    name: 'Tintes y color',
    description: 'Coloración personalizada para renovar tu look.',
    price: null,
    professional: 'Esmeralda Espinal',
  },
  {
    id: 'hair-wash',
    category: 'cabello',
    name: 'Lavado de cabeza',
    description: 'Limpieza, cuidado y un momento para desconectar.',
    price: null,
    professional: 'Esmeralda Espinal',
  },
  {
    id: 'makeup-social',
    category: 'maquillaje',
    name: 'Maquillaje social con pestañas',
    description: 'Un look pulido y especial, listo para tu evento.',
    price: 2500,
    professional: 'Ambar Rojas',
  },
  {
    id: 'makeup-quinceanera',
    category: 'maquillaje',
    name: 'Maquillaje para quinceañera con pestañas',
    description: 'Un look especial para celebrar un día inolvidable.',
    price: 3500,
    professional: 'Ambar Rojas',
  },
  {
    id: 'makeup-bride',
    category: 'maquillaje',
    name: 'Maquillaje de novia',
    description: 'Un maquillaje nupcial personalizado para tu gran día.',
    price: 4000,
    professional: 'Ambar Rojas',
  },
  {
    id: 'makeup-glam',
    category: 'maquillaje',
    name: 'Maquillaje glam con pestañas',
    description: 'Un acabado glamuroso con pestañas incluidas.',
    price: 3000,
    professional: 'Ambar Rojas',
  },
  {
    id: 'lash-classic',
    category: 'pestanas',
    name: 'Pestañas pelo a pelo clásicas',
    description: 'Un efecto definido y natural para realzar tu mirada.',
    price: 2500,
    professional: 'Ambar Rojas',
  },
  {
    id: 'lash-volume',
    category: 'pestanas',
    name: 'Pestañas pelo a pelo volumen tecnológico',
    description: 'Más dimensión y presencia con un acabado ligero.',
    price: 3300,
    professional: 'Ambar Rojas',
  },
  {
    id: 'lash-clusters',
    category: 'pestanas',
    name: 'Pestañas por grupito',
    description: 'Un toque de volumen para completar tu look.',
    price: 1200,
    professional: 'Ambar Rojas',
  },
  {
    id: 'brow-threading',
    category: 'cejas',
    name: 'Depilación en hilo',
    description: 'Definición precisa respetando la forma de tus cejas.',
    price: 500,
    professional: 'Ambar Rojas',
  },
  {
    id: 'brow-tweezers',
    category: 'cejas',
    name: 'Depilación con pinza',
    description: 'Un diseño limpio y delicado, pelo a pelo.',
    price: 350,
    professional: 'Ambar Rojas',
  },
  {
    id: 'brow-razor',
    category: 'cejas',
    name: 'Depilación con navaja',
    description: 'Una forma definida con un acabado rápido y suave.',
    price: 200,
    professional: 'Ambar Rojas',
  },
  {
    id: 'brow-tint',
    category: 'cejas',
    name: 'Tintado de cejas temporal',
    description: 'Un tono temporal para dar más presencia a tus cejas.',
    price: 500,
    professional: 'Ambar Rojas',
  },
  {
    id: 'brow-threading-tint',
    category: 'cejas',
    name: 'Depilación en hilo + tintado',
    description: 'Definición y color temporal en un solo servicio.',
    price: 900,
    professional: 'Ambar Rojas',
  },
]

export const INSTAGRAM_HANDLE = 'jambarbeautysstudio'
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`
export const STUDIO_WHATSAPP_NUMBER = '18295511704'
export const STUDIO_PHONE_DISPLAY = '+1 829 551 1704'

export function formatServicePrice(price: number | null) {
  return price === null ? 'A cotizar' : `$${price.toLocaleString('en-US')}`
}

export function createWhatsAppUrl(message: string) {
  return `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
