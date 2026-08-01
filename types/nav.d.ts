export interface NavItem {
  label: string
  href: string      // anchor id, misal '#tentang'
  isCta?: boolean    // true untuk "Booking Sekarang"
}

export interface SocialLink {
  label: string
  href: string
  icon: string       // nama icon Lucide, misal 'lucide:instagram'
}