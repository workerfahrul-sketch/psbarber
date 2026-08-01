<script setup lang="ts">
import { cn } from '~/utils/cn'

interface Props {
  variant?: 'primary' | 'outline' | 'ghost' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  as?: 'button' | 'a' | 'NuxtLink'
  href?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  as: 'button',
})

const base = 'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium rounded-full transition-all duration-300 ease-out active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none'

const variants: Record<string, string> = {
  primary: 'bg-gold text-primary-dark hover:shadow-gold-glow hover:brightness-110',
  outline: 'border border-gold/70 text-gold bg-transparent hover:border-gold hover:bg-gold/10',
  ghost: 'text-text hover:text-gold underline-offset-4 hover:underline',
  dark: 'bg-primary text-text hover:bg-primary-light',
}

// Ukuran dijaga tetap proporsional — tidak terlalu besar di breakpoint apa pun.
const sizes: Record<string, string> = {
  sm: 'text-body-sm px-4 py-2',
  md: 'text-body-sm px-5 py-2.5',
  lg: 'text-body px-6 py-3',
}

const classes = computed(() =>
  cn(base, variants[props.variant], sizes[props.size])
)
</script>

<template>
  <component :is="as === 'NuxtLink' ? resolveComponent('NuxtLink') : as" :href="href" :class="classes">
    <slot name="icon-left" />
    <slot />
    <slot name="icon-right" />
  </component>
</template>