<script setup lang="ts">
interface Props {
  variant?: 'line' | 'accent'
  align?: 'left' | 'center'
}
withDefaults(defineProps<Props>(), { variant: 'accent', align: 'center' })
</script>

<template>
  <div
    v-if="variant === 'accent'"
    :class="['h-[2px] w-12 bg-gold', align === 'center' ? 'mx-auto' : '']"
  />
  <hr v-else class="border-gray/20 w-full" />
</template>