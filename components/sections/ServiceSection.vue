<script setup lang="ts">
import { formatCurrency } from '~/utils/formatCurrency'

const { services } = useServices()
</script>

<template>
  <SectionWrapper id="layanan" background="light">
    <AppContainer size="wide">
      <SectionTitle
        eyebrow="Layanan Kami"
        title="Pilihan Layanan Grooming"
        description="Beragam layanan grooming pria dengan hasil rapi dan berkualitas."
      />

      <div class="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AppCard
          v-for="service in services"
          :key="service.slug"
          variant="outline"
          class="flex flex-col gap-4 border-primary/15"
        >
          <IconBox :icon="service.icon" variant="filled" size="md" />

          <div>
            <AppHeading as="h3" variant="sub">{{ service.name }}</AppHeading>
            <p class="mt-2 text-body-sm text-primary/70 leading-relaxed">
              {{ service.description }}
            </p>
          </div>

          <div class="mt-auto flex items-center justify-between border-t border-primary/10 pt-4">
            <span class="text-body-sm text-primary/60">{{ service.duration }}</span>
            <span class="font-display text-h4 text-gold-600">
              {{ formatCurrency(service.priceFrom) }}
            </span>
          </div>
        </AppCard>
      </div>
    </AppContainer>
  </SectionWrapper>
</template>
