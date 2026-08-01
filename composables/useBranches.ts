import { branches } from '~/data/branches.data'
import { siteConfig } from '~/data/site.config'
import type { Branch } from '~/types/branch'

export function useBranches() {
  function waLink(branch: Branch) {
    const message = `Halo, saya ingin booking di ${branch.name}`
    return `https://wa.me/${branch.phone}?text=${encodeURIComponent(message)}`
  }

  return { branches, waLink, siteConfig }
}
