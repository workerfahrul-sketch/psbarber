<script setup lang="ts">
interface Props {
  id: string
  background?: 'dark' | 'light'
}
withDefaults(defineProps<Props>(), { background: 'dark' })
</script>

<template>
  <section
    :id="id"
    :class="[
      'py-16 md:py-22 lg:py-30 scroll-mt-20',
      background === 'dark' ? 'bg-background text-text' : 'bg-secondary text-primary',
    ]"
  >
    <slot />
  </section>
</template>