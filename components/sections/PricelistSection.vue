<script setup lang="ts">
import { formatCurrency } from '~/utils/formatCurrency'
import { siteConfig } from '~/data/site.config'

const { pricelist } = usePricelist()

const waLink = computed(() =>
  `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(siteConfig.whatsapp.message)}`,
)
</script>

<template>
  <SectionWrapper id="pricelist" background="dark">
    <AppContainer size="content">
      <SectionTitle
        eyebrow="Daftar Harga"
        title="Pricelist Layanan"
        description="Harga transparan tanpa biaya tersembunyi. Booking langsung via WhatsApp."
      />

      <div class="mt-12 flex flex-col gap-10">
        <div v-for="group in pricelist" :key="group.category">
          <h3 class="font-accent text-caption uppercase tracking-[0.15em] text-gold mb-4">
            {{ group.category }}
          </h3>

          <ul class="flex flex-col divide-y divide-gray/10 rounded-lg bg-background-elevated">
            <li
              v-for="item in group.items"
              :key="item.slug"
              class="flex items-center justify-between gap-4 px-5 py-4"
            >
              <div>
                <p class="text-body text-text">{{ item.name }}</p>
                <p v-if="item.note" class="text-caption text-text-muted">{{ item.note }}</p>
              </div>
              <span class="shrink-0 font-display text-h4 text-gold">
                {{ formatCurrency(item.price) }}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-12 flex justify-center">
        <AppButton
          variant="primary"
          size="lg"
          as="a"
          :href="waLink"
          target="_blank"
          rel="noopener noreferrer"
        >
          <template #icon-left>
            <Icon name="lucide:message-circle" class="h-5 w-5" aria-hidden="true" />
          </template>
          Booking Sekarang via WhatsApp
        </AppButton>
      </div>
    </AppContainer>
  </SectionWrapper>
</template>
