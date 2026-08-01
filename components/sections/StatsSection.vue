<script setup lang="ts">
import { stats } from '~/data/stats.data'

const sectionRef = ref<HTMLElement | null>(null)
const displayValues = ref(stats.map(() => 0))
const hasAnimated = ref(false)

function animateCount() {
  if (hasAnimated.value) return
  hasAnimated.value = true

  stats.forEach((stat, index) => {
    const duration = 1200
    const start = performance.now()

    function step(now: number) {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      displayValues.value[index] = Math.round(stat.value * eased)
      if (progress < 1) requestAnimationFrame(step)
    }

    requestAnimationFrame(step)
  })
}

onMounted(() => {
  if (!import.meta.client || !('IntersectionObserver' in window) || !sectionRef.value) {
    displayValues.value = stats.map((s) => s.value)
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) {
        animateCount()
        observer.disconnect()
      }
    },
    { threshold: 0.4 },
  )
  observer.observe(sectionRef.value)

  onUnmounted(() => observer.disconnect())
})
</script>

<template>
  <section ref="sectionRef" class="bg-primary-dark py-14 md:py-18">
    <AppContainer size="wide">
      <div class="grid grid-cols-2 gap-8 md:grid-cols-4">
        <div
          v-for="(stat, index) in stats"
          :key="stat.label"
          class="flex flex-col items-center gap-2 text-center"
        >
          <Icon :name="stat.icon" class="h-6 w-6 text-gold" aria-hidden="true" />
          <p class="font-display text-h2 text-text">
            {{ displayValues[index] }}{{ stat.suffix }}
          </p>
          <p class="text-body-sm text-text-muted">{{ stat.label }}</p>
        </div>
      </div>
    </AppContainer>
  </section>
</template>
