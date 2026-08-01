import { scrollToElement, hrefToId } from '~/utils/scrollHelper'

/**
 * Menangani klik pada link anchor (#section) agar melakukan smooth scroll
 * dengan offset navbar sticky, alih-alih jump instan bawaan browser.
 * (PB-004)
 */
export function useSmoothScroll(navbarOffset = 80) {
  function onAnchorClick(event: MouseEvent, href: string) {
    if (!href.startsWith('#')) return
    event.preventDefault()

    const id = hrefToId(href)
    scrollToElement(`#${id}`, navbarOffset)

    if (import.meta.client) {
      history.pushState(null, '', href)
    }
  }

  return { onAnchorClick }
}
