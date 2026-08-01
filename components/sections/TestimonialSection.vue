<script setup lang="ts">
const { testimonials } = useTestimonials()
</script>

<template>
  <SectionWrapper id="testimoni" background="dark">
    <AppContainer size="wide">
      <SectionTitle
        eyebrow="Kata Pelanggan"
        title="Testimoni Pelanggan Kami"
        description="Kepuasan pelanggan adalah prioritas utama kami."
      />

      <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <AppCard
          v-for="testimonial in testimonials"
          :key="testimonial.slug"
          variant="elevated"
          class="flex flex-col gap-4"
        >
          <div class="flex gap-1" aria-hidden="true">
            <Icon
              v-for="i in 5"
              :key="i"
              name="lucide:star"
              :class="i <= testimonial.rating ? 'text-gold' : 'text-gray-dark'"
              class="h-4 w-4"
            />
          </div>

          <p class="text-body-sm italic text-text-muted leading-relaxed">
            &ldquo;{{ testimonial.quote }}&rdquo;
          </p>

          <div class="mt-auto flex items-center gap-3 pt-2">
            <AppImage
              :src="testimonial.avatar"
              :alt="`Foto ${testimonial.name}`"
              aspect="square"
              rounded="rounded-full"
              class="w-10"
            />
            <div>
              <p class="text-body-sm font-medium text-text">{{ testimonial.name }}</p>
              <p class="text-caption text-text-muted">{{ testimonial.role }}</p>
            </div>
          </div>
        </AppCard>
      </div>
    </AppContainer>
  </SectionWrapper>
</template>
