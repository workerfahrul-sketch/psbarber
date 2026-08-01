<script setup lang="ts">
interface Props {
  size?: 'narrow' | 'content' | 'wide'
  as?: string
}
const props = withDefaults(defineProps<Props>(), { size: 'content', as: 'div' })

const sizeMap = {
  narrow: 'max-w-narrow',
  content: 'max-w-content',
  wide: 'max-w-wide',
}
</script>

<template>
  <component :is="as" :class="['mx-auto w-full px-5 sm:px-6 md:px-8 lg:px-10 xl:px-14 2xl:px-20', sizeMap[props.size]]">
    <slot />
  </component>
</template>