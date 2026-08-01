<script setup lang="ts">
import { cn } from '~/utils/cn'

interface Props {
  variant?: 'elevated' | 'outline' | 'light'
  hoverable?: boolean
}
const props = withDefaults(defineProps<Props>(), { variant: 'elevated', hoverable: true })

const variants = {
  elevated: 'bg-background-elevated shadow-card',
  outline: 'bg-transparent border border-gray/30',
  light: 'bg-secondary text-primary',
}
</script>

<template>
  <div :class="cn(
    'rounded-lg p-6 transition-all duration-300',
    variants[props.variant],
    hoverable && 'hover:-translate-y-1 hover:shadow-gold-glow'
  )">
    <slot />
  </div>
</template>