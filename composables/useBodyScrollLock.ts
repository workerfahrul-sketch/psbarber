// composables/useBodyScrollLock.ts
export function useBodyScrollLock(isOpen: Ref<boolean>) {
  watch(isOpen, (open) => {
    if (import.meta.client) {
      document.body.style.overflow = open ? 'hidden' : ''
    }
  })

  onUnmounted(() => {
    if (import.meta.client) document.body.style.overflow = ''
  })
}