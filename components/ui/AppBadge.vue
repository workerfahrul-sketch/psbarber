<script setup lang="ts">
interface Props {
  variant?: 'gold' | 'outline' | 'neutral'
}
withDefaults(defineProps<Props>(), { variant: 'gold' })

const variants = {
  gold: 'bg-gold text-primary-dark',
  outline: 'border border-gold text-gold',
  neutral: 'bg-primary-light text-text-muted',
}
</script>

<template>
  <span :class="[variants[variant], 'inline-flex items-center rounded-full px-3 py-1 text-caption font-medium uppercase tracking-wide']">
    <slot />
  </span>
</template>