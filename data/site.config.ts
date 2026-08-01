import type { NavItem, SocialLink } from '~/types/nav'

export const siteConfig = {
  name: 'Logo Barber',
  tagline: 'Premium Grooming Experience',
  description:
    'Barbershop premium dengan konsep modern & elegan. Menghadirkan pengalaman grooming terbaik untuk pria masa kini.',
  whatsapp: {
    number: '6281234567890',
    message: 'Halo, saya ingin booking di Piston Barbershop',
  },
  email: 'hello@pistonbarbershop.com',
  address: 'Jl. Sudirman No. 1, Jepara, Jawa Tengah',
  openHours: 'Setiap Hari, 09.00 – 21.00',
}

// Menu utama Navbar (ringkas — sesuai ketentuan hanya 4 item)
export const navbarMenu: NavItem[] = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Kontak', href: '#kontak' },
]

// Menu lengkap Drawer (semua section)
export const drawerMenu: NavItem[] = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Keunggulan', href: '#keunggulan' },
  { label: 'Capster', href: '#capster' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Pricelist', href: '#pricelist' },
  { label: 'Portofolio', href: '#portofolio' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'Cabang', href: '#cabang' },
  { label: 'Kontak', href: '#kontak' },
  { label: 'Booking Sekarang', href: '#booking', isCta: true },
]

export const socialLinks: SocialLink[] = [
  { label: 'Instagram', href: 'https://instagram.com', icon: 'lucide:instagram' },
  { label: 'TikTok', href: 'https://tiktok.com', icon: 'simple-icons:tiktok' },
  { label: 'WhatsApp', href: `https://wa.me/${'6281234567890'}`, icon: 'lucide:phone' },
]