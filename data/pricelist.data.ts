import type { PricelistCategory } from '~/types/pricelist'

export const pricelist: PricelistCategory[] = [
  {
    category: 'Haircut',
    items: [
      { slug: 'haircut-reguler', name: 'Haircut Reguler', price: 35000 },
      { slug: 'haircut-premium', name: 'Haircut Premium', price: 65000 },
      { slug: 'haircut-kids', name: 'Haircut Anak (di bawah 10 tahun)', price: 30000 },
    ],
  },
  {
    category: 'Grooming',
    items: [
      { slug: 'shaving', name: 'Shaving & Rapi Jenggot', price: 30000 },
      { slug: 'hair-coloring', name: 'Hair Coloring', price: 120000, note: 'Mulai dari' },
      { slug: 'perming', name: 'Perming / Smoothing', price: 150000, note: 'Mulai dari' },
    ],
  },
  {
    category: 'Perawatan',
    items: [
      { slug: 'creambath', name: 'Creambath', price: 45000 },
      { slug: 'hair-spa', name: 'Hair Spa', price: 75000 },
      { slug: 'hair-tonic', name: 'Hair Tonic Treatment', price: 40000 },
    ],
  },
]
