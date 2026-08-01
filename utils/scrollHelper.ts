/**
 * Scroll halus menuju elemen dengan offset (mengakomodasi navbar sticky).
 */
export function scrollToElement(selector: string, offset = 80) {
  if (!import.meta.client) return
  const el = document.querySelector(selector)
  if (!el) return

  const top = el.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({ top, behavior: 'smooth' })
}

/**
 * Ambil id section aktif dari href anchor, misal "#tentang" -> "tentang"
 */
export function hrefToId(href: string): string {
  return href.replace('#', '')
}
