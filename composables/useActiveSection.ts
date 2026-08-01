/**
 * Mendeteksi section yang sedang aktif di viewport menggunakan
 * IntersectionObserver, dipakai untuk highlight menu navbar aktif.
 */
export function useActiveSection(sectionIds: string[], options?: IntersectionObserverInit) {
  const activeId = ref<string>(sectionIds[0] ?? '')

  onMounted(() => {
    if (!import.meta.client || !('IntersectionObserver' in window)) return

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el)

    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible?.target.id) {
          activeId.value = visible.target.id
        }
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.25, 0.5, 0.75, 1], ...options },
    )

    elements.forEach((el) => observer.observe(el))

    onUnmounted(() => observer.disconnect())
  })

  return { activeId }
}
