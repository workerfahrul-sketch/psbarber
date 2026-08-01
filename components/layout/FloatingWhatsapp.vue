<script setup lang="ts">
import { siteConfig } from '~/data/site.config'

const waLink = computed(() =>
  `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(siteConfig.whatsapp.message)}`
)
</script>

<template>
  <a
    :href="waLink"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat via WhatsApp"
    class="fixed bottom-6 left-6 z-30 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-soft hover:scale-105 transition-transform duration-300"
  >
    <Icon name="lucide:message-circle" class="w-7 h-7 text-white" />
    <span class="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
  </a>
</template>
