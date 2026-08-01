<script setup lang="ts">
import { siteConfig } from '~/data/site.config'

useSeoMeta({
  title: 'Premium Grooming Experience di Jepara',
  description:
    'Barbershop premium modern & elegan di Jepara. Layanan potong rambut, cukur jenggot, dan grooming profesional oleh capster berpengalaman.',
  ogTitle: 'Piston Barbershop — Premium Grooming Experience',
  ogDescription:
    'Rasakan pengalaman grooming premium dengan sentuhan profesional. Booking sekarang!',
  ogImage: 'https://pistonbarbershop.com/og-image.jpg',
  ogUrl: 'https://pistonbarbershop.com',
  ogType: 'website',
  ogLocale: 'id_ID',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Piston Barbershop — Premium Grooming Experience',
  twitterDescription: 'Barbershop premium modern & elegan di Jepara.',
  twitterImage: 'https://pistonbarbershop.com/og-image.jpg',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://pistonbarbershop.com' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'HairSalon',
        name: siteConfig.name,
        image: 'https://pistonbarbershop.com/og-image.jpg',
        address: {
          '@type': 'PostalAddress',
          streetAddress: siteConfig.address,
          addressLocality: 'Jepara',
          addressCountry: 'ID',
        },
        telephone: `+${siteConfig.whatsapp.number}`,
        priceRange: '$$',
        openingHours: siteConfig.openHours,
      }),
    },
  ],
})
</script>

<template>
  <div>
    <!-- Above the fold: load eager, tanpa lazy -->
    <HeroSection />
    <AboutSection />
    <StatsSection />

    <!-- Below the fold: hydrate hanya saat masuk viewport -->
    <LazyAdvantageSection hydrate-on-visible />
    <LazyCapsterSection hydrate-on-visible />
    <LazyServiceSection hydrate-on-visible />
    <LazyPricelistSection hydrate-on-visible />
    <LazyPortfolioSection hydrate-on-visible />
    <LazyTestimonialSection hydrate-on-visible />
    <LazyBranchSection hydrate-on-visible />
    <LazyCtaBookingSection hydrate-on-visible />
    <LazyContactSection hydrate-on-visible />
  </div>

  </template>