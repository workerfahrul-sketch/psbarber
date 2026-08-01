import { capsters } from '~/data/capsters.data'
import { siteConfig } from '~/data/site.config'
import type { Capster } from '~/types/capster'

export function useCapsters() {
  function waLink(capster: Capster) {
    return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(capster.waMessage)}`
  }

  return { capsters, waLink }
}
