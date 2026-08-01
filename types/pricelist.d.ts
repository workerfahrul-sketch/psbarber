export interface PricelistItem {
  slug: string
  name: string
  price: number
  note?: string
}

export interface PricelistCategory {
  category: string
  items: PricelistItem[]
}
