<script setup lang="ts">
import { siteConfig } from '~/data/site.config'

const waLink = computed(() =>
  `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(siteConfig.whatsapp.message)}`,
)
</script>

<template>
  <section id="booking" class="bg-background py-16 md:py-20">
    <AppContainer size="wide">
      <CtaBanner
        title="Siap Tampil Lebih Percaya Diri?"
        description="Booking sekarang juga dan rasakan pengalaman grooming premium bersama capster terbaik kami."
        button-label="Booking via WhatsApp"
        :button-href="waLink"
      />
    </AppContainer>
  </section>
</template>
