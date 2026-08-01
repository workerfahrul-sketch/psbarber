<script setup lang="ts">
const { branches, waLink } = useBranches()
</script>

<template>
  <SectionWrapper id="cabang" background="light">
    <AppContainer size="wide">
      <SectionTitle
        eyebrow="Lokasi Kami"
        title="Cabang Piston Barbershop"
        description="Kunjungi cabang terdekat dari lokasimu."
      />

      <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div
          v-for="branch in branches"
          :key="branch.slug"
          class="flex flex-col overflow-hidden rounded-lg border border-primary/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-gold-glow"
        >
          <AppImage :src="branch.image" :alt="branch.alt" aspect="video" rounded="rounded-none" />

          <div class="flex flex-col gap-3 p-5">
            <AppHeading as="h3" variant="sub">{{ branch.name }}</AppHeading>

            <p class="flex items-start gap-2 text-body-sm text-primary/70">
              <Icon name="lucide:map-pin" class="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              {{ branch.address }}
            </p>

            <p class="flex items-center gap-2 text-body-sm text-primary/70">
              <Icon name="lucide:clock" class="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              {{ branch.openHours }}
            </p>

            <div class="mt-2 flex flex-col gap-2 sm:flex-row">
              <AppButton
                variant="outline"
                size="sm"
                as="a"
                :href="branch.mapsUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="flex-1"
              >
                <template #icon-left>
                  <Icon name="lucide:navigation" class="h-4 w-4" aria-hidden="true" />
                </template>
                Buka Maps
              </AppButton>
              <AppButton
                variant="primary"
                size="sm"
                as="a"
                :href="waLink(branch)"
                target="_blank"
                rel="noopener noreferrer"
                class="flex-1"
              >
                <template #icon-left>
                  <Icon name="lucide:message-circle" class="h-4 w-4" aria-hidden="true" />
                </template>
                Booking
              </AppButton>
            </div>
          </div>
        </div>
      </div>
    </AppContainer>
  </SectionWrapper>
</template>
