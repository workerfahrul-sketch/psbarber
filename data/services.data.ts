import type { Service } from '~/types/service'

export const services: Service[] = [
  {
    slug: 'haircut-reguler',
    icon: 'lucide:scissors',
    name: 'Haircut Reguler',
    description: 'Potong rambut sesuai keinginan dengan konsultasi gaya dari capster berpengalaman.',
    priceFrom: 35000,
    duration: '30 menit',
  },
  {
    slug: 'haircut-premium',
    icon: 'lucide:sparkles',
    name: 'Haircut Premium',
    description: 'Potong rambut + styling detail, cuci rambut, dan pijat relaksasi singkat.',
    priceFrom: 65000,
    duration: '45 menit',
  },
  {
    slug: 'shaving',
    icon: 'lucide:axe',
    name: 'Shaving & Jenggot',
    description: 'Cukur jenggot dan kumis rapi menggunakan pisau cukur klasik dengan hot towel.',
    priceFrom: 30000,
    duration: '20 menit',
  },
  {
    slug: 'hair-coloring',
    icon: 'lucide:palette',
    name: 'Hair Coloring',
    description: 'Pewarnaan rambut dengan produk berkualitas, aman untuk kulit kepala.',
    priceFrom: 120000,
    duration: '60 menit',
  },
  {
    slug: 'creambath',
    icon: 'lucide:droplets',
    name: 'Creambath',
    description: 'Perawatan rambut & kulit kepala dengan pijat relaksasi menenangkan.',
    priceFrom: 45000,
    duration: '40 menit',
  },
  {
    slug: 'hair-spa',
    icon: 'lucide:flower-2',
    name: 'Hair Spa',
    description: 'Perawatan intensif untuk rambut kering & rusak, membuatnya lebih sehat berkilau.',
    priceFrom: 75000,
    duration: '50 menit',
  },
]
