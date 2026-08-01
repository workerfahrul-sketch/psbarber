export interface HeroCta {
  label: string
  href: string
}

export interface HeroQuickInfo {
  icon: string   // nama icon Lucide
  label: string
}

export interface HeroContent {
  eyebrow: string
  title: string
  highlight: string        // kata yang diberi warna gold di akhir title
  description: string
  primaryCta: HeroCta
  secondaryCta: HeroCta
  image: {
    src: string
    alt: string
  }
  quickInfo: HeroQuickInfo[]
}