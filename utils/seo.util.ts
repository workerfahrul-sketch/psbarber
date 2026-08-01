interface BuildMetaOptions {
  title: string
  description: string
  path?: string
  image?: string
}

/**
 * Helper kecil untuk membangun object useSeoMeta secara konsisten di
 * setiap halaman, agar Meta Title, Description, OG, dan Twitter Card
 * selalu lengkap tanpa duplikasi (PB-025 / PB-026).
 */
export function buildSeoMeta(options: BuildMetaOptions) {
  const { title, description, path = '/', image = '/og-image.jpg' } = options
  const url = `https://pistonbarbershop.com${path}`
  const absoluteImage = image.startsWith('http')
    ? image
    : `https://pistonbarbershop.com${image}`

  return {
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogImage: absoluteImage,
    ogUrl: url,
    ogType: 'website' as const,
    ogLocale: 'id_ID',
    twitterCard: 'summary_large_image' as const,
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: absoluteImage,
  }
}
