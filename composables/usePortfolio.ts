import { portfolio } from '~/data/portfolio.data'

export function usePortfolio() {
  const categories = computed(() => [
    'Semua',
    ...new Set(portfolio.map((item) => item.category)),
  ])

  return { portfolio, categories }
}
