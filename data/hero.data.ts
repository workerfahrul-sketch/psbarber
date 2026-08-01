import type { HeroContent } from '~/types/hero'

export const heroContent: HeroContent = {
  eyebrow: 'Piston Barbershop — Since 2018',
  title: 'Tampil Percaya Diri dengan',
  highlight: 'Gaya Rambut Sempurna',
  description:
    'Rasakan pengalaman grooming premium dengan sentuhan profesional dari capster berpengalaman. Nyaman, elegan, dan hasil yang selalu memuaskan.',
  primaryCta: { label: 'Booking Sekarang', href: '#booking' },
  secondaryCta: { label: 'Lihat Layanan', href: '#layanan' },
  image: {
    src: '/images/hero/hero-barber.jpg',
    alt: 'Capster profesional sedang memotong rambut klien di Piston Barbershop',
  },
  quickInfo: [
    { icon: 'lucide:clock', label: 'Buka Setiap Hari, 09.00–21.00' },
    { icon: 'lucide:map-pin', label: '3 Cabang di Jepara' },
    { icon: 'lucide:star', label: 'Rating 4.9/5 dari 500+ Klien' },
  ],
}
