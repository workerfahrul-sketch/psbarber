<script setup lang="ts">
interface Props {
  icon: string
  variant?: 'filled' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}
const props = withDefaults(defineProps<Props>(), { variant: 'outline', size: 'md' })

const sizeMap = { sm: 'w-10 h-10', md: 'w-14 h-14', lg: 'w-20 h-20' }
const iconSizeMap = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' }

const variantClass = {
  filled: 'bg-gold text-primary-dark',
  outline: 'border border-gold text-gold bg-transparent',
}
</script>

<template>
  <div :class="[sizeMap[size], variantClass[variant], 'rounded-lg flex items-center justify-center']">
    <Icon :name="icon" :class="iconSizeMap[size]" />
  </div>
</template>