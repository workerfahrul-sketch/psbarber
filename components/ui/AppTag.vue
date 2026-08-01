<script setup lang="ts">
interface Props { icon?: string }
defineProps<Props>()
</script>

<template>
  <span class="inline-flex items-center gap-1.5 text-body-sm text-text-muted">
    <Icon v-if="icon" :name="icon" class="w-4 h-4 text-gold" />
    <slot />
  </span>
</template>