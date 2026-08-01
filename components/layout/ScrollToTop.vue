<script setup lang="ts">
const { y, isScrolled } = useScrollState(400)

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <Transition name="fade">
    <button
      v-if="isScrolled"
      aria-label="Kembali ke atas"
      class="fixed bottom-6 right-6 z-30 w-12 h-12 rounded-full bg-primary-light border border-gold/40 flex items-center justify-center shadow-soft hover:bg-gold hover:text-primary-dark transition-colors duration-300"
      @click="scrollToTop"
    >
      <Icon name="lucide:arrow-up" class="w-5 h-5" />
    </button>
  </Transition>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>