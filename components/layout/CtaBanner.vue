<script setup lang="ts">
interface Props {
  title: string
  description?: string
  buttonLabel?: string
  buttonHref?: string
}
withDefaults(defineProps<Props>(), {
  buttonLabel: 'Booking Sekarang',
  buttonHref: '#booking',
})
</script>

<template>
  <div class="bg-gold rounded-lg px-6 py-10 md:py-14 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
    <div>
      <AppHeading as="h3" variant="sub" class="text-primary-dark">{{ title }}</AppHeading>
      <p v-if="description" class="text-primary-dark/80 mt-2">{{ description }}</p>
    </div>
    <AppButton
      variant="dark"
      :href="buttonHref"
      as="a"
      target="_blank"
      rel="noopener noreferrer"
    >
      {{ buttonLabel }}
    </AppButton>
  </div>
</template>