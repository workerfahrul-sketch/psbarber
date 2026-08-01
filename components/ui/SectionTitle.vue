<script setup lang="ts">
interface Props {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
}
withDefaults(defineProps<Props>(), { align: 'center' })
</script>

<template>
  <div :class="['flex flex-col gap-3', align === 'center' ? 'items-center text-center' : 'items-start text-left']">
    <span v-if="eyebrow" class="font-accent text-caption tracking-[0.15em] uppercase text-gold">
      {{ eyebrow }}
    </span>
    <AppHeading variant="section">{{ title }}</AppHeading>
    <p v-if="description" class="text-body text-current/70 max-w-narrow">
      {{ description }}
    </p>
    <AppDivider class="mt-2" />
  </div>
</template>