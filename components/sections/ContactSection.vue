<script setup lang="ts">
import { siteConfig, socialLinks } from '~/data/site.config'

const waLink = computed(() =>
  `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(siteConfig.whatsapp.message)}`,
)

const contactItems = computed(() => [
  {
    icon: 'lucide:phone',
    label: 'WhatsApp',
    value: `+${siteConfig.whatsapp.number}`,
    href: waLink.value,
  },
  {
    icon: 'lucide:mail',
    label: 'Email',
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: 'lucide:map-pin',
    label: 'Alamat',
    value: siteConfig.address,
    href: undefined,
  },
  {
    icon: 'lucide:clock',
    label: 'Jam Operasional',
    value: siteConfig.openHours,
    href: undefined,
  },
])
</script>

<template>
  <SectionWrapper id="kontak" background="dark">
    <AppContainer size="wide">
      <SectionTitle
        eyebrow="Hubungi Kami"
        title="Ada Pertanyaan? Hubungi Kami"
        description="Tim kami siap membantu menjawab pertanyaan seputar layanan dan booking."
      />

      <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="item in contactItems"
          :key="item.label"
          class="flex flex-col items-center gap-3 rounded-lg bg-background-elevated p-6 text-center"
        >
          <IconBox :icon="item.icon" variant="filled" size="md" />
          <p class="text-body-sm text-text-muted">{{ item.label }}</p>
          <component
            :is="item.href ? 'a' : 'p'"
            :href="item.href"
            :target="item.href?.startsWith('http') ? '_blank' : undefined"
            :rel="item.href?.startsWith('http') ? 'noopener noreferrer' : undefined"
            class="text-body font-medium text-text"
            :class="item.href && 'hover:text-gold transition-colors'"
          >
            {{ item.value }}
          </component>
        </div>
      </div>

      <div class="mt-10 flex justify-center gap-4">
        <a
          v-for="social in socialLinks"
          :key="social.label"
          :href="social.href"
          :aria-label="social.label"
          target="_blank"
          rel="noopener noreferrer"
          class="flex h-12 w-12 items-center justify-center rounded-full border border-gray/30 hover:border-gold hover:text-gold transition-colors"
        >
          <Icon :name="social.icon" class="h-5 w-5" aria-hidden="true" />
        </a>
      </div>

      <!-- Lokasi / Google Maps -->
      <div class="mt-12 overflow-hidden rounded-lg border border-gray/15 shadow-card">
        <div class="relative aspect-video w-full">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.3569340115005!2d110.80956297524261!3d-6.726229993269786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e70db2b35a343e5%3A0xd9f36d936d1eb00e!2sChintya%20Interior%20%26%20Furniture!5e0!3m2!1sid!2sid!4v1785591510175!5m2!1sid!2sid"
            title="Lokasi Piston Barbershop di Google Maps"
            class="absolute inset-0 h-full w-full border-0"
            allowfullscreen
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </AppContainer>
  </SectionWrapper>
</template>
