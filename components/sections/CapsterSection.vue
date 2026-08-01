<script setup lang="ts">
const { capsters, waLink } = useCapsters()
</script>

<template>
  <SectionWrapper id="capster" background="dark">
    <AppContainer size="wide">
      <SectionTitle
        eyebrow="Tim Kami"
        title="Capster Profesional Kami"
        description="Ditangani oleh capster berpengalaman yang siap mewujudkan gaya rambut impianmu."
      />

      <div class="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <AppCard
          v-for="capster in capsters"
          :key="capster.slug"
          variant="elevated"
          class="flex flex-col items-center gap-4 p-5 text-center"
        >
          <AppImage
            :src="capster.image"
            :alt="capster.alt"
            aspect="square"
            rounded="rounded-full"
            class="w-32"
          />

          <div>
            <p class="font-display text-h4 text-text">{{ capster.name }}</p>
            <p class="text-body-sm text-gold">{{ capster.role }}</p>
          </div>

          <p class="text-caption text-text-muted">
            {{ capster.experienceYears }} tahun pengalaman
          </p>

          <div class="flex flex-wrap justify-center gap-2">
            <AppBadge v-for="specialty in capster.specialties" :key="specialty" variant="neutral">
              {{ specialty }}
            </AppBadge>
          </div>

          <AppButton
            variant="outline"
            size="sm"
            as="a"
            :href="waLink(capster)"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-2 w-full"
          >
            <template #icon-left>
              <Icon name="lucide:message-circle" class="h-4 w-4" aria-hidden="true" />
            </template>
            Booking via WhatsApp
          </AppButton>
        </AppCard>
      </div>
    </AppContainer>
  </SectionWrapper>
</template>
