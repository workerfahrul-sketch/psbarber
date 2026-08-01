// composables/useScrollState.ts
import { useScroll, useWindowScroll } from '@vueuse/core'

export function useScrollState(threshold = 50) {
  const { y } = useWindowScroll()
  const isScrolled = computed(() => y.value > threshold)
  return { y, isScrolled }
}