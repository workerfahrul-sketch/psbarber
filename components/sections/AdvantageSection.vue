<script setup lang="ts">
import { advantages } from '~/data/advantages.data'
</script>

<template>
  <SectionWrapper id="keunggulan" background="light">
    <AppContainer size="wide">
      <SectionTitle
        eyebrow="Kenapa Memilih Kami"
        title="Keunggulan Piston Barbershop"
        description="Bukan sekadar potong rambut — kami menghadirkan pengalaman grooming premium yang lengkap."
      />

      <div class="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <AppCard
          v-for="item in advantages"
          :key="item.title"
          variant="outline"
          class="flex flex-col items-center gap-4 border-primary/15 text-center"
        >
          <IconBox :icon="item.icon" variant="filled" size="lg" />
          <AppHeading as="h3" variant="sub" align="center">
            {{ item.title }}
          </AppHeading>
          <p class="text-body-sm text-primary/70 leading-relaxed">
            {{ item.description }}
          </p>
        </AppCard>
      </div>
    </AppContainer>
  </SectionWrapper>
</template>
