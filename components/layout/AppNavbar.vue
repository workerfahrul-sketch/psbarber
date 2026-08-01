<script setup lang="ts">
import { navbarMenu, siteConfig } from '~/data/site.config'

const { isScrolled } = useScrollState(50)
const isDrawerOpen = ref(false)
</script>

<template>
  <header
    :class="[
      'fixed top-0 inset-x-0 z-40 transition-all duration-300 ease-out',
      isScrolled
        ? 'bg-background/95 backdrop-blur-md shadow-soft py-5'
        : 'bg-transparent py-5',
    ]"
  >
    <AppContainer size="wide" class="flex items-center justify-between">
      <!-- Logo -->
      <NuxtLink href="#beranda" class="font-display text-h4 text-text shrink-0">
        {{ siteConfig.name }}
      </NuxtLink>

      <!-- Menu tengah (desktop only) -->
      <nav class="hidden md:flex items-center gap-8" aria-label="Menu utama">
        <a
          v-for="item in navbarMenu"
          :key="item.href"
          :href="item.href"
          class="text-body-sm text-text/90 hover:text-gold transition-colors duration-200"
        >
          {{ item.label }}
        </a>
      </nav>

      <!-- Hamburger -->
     <button
    type="button"
    aria-label="Buka menu navigasi"
    aria-haspopup="dialog"
    :aria-expanded="isDrawerOpen"
    class="flex w-10 h-10 items-center justify-center text-gold transition-transform duration-200 hover:scale-110"
    @click="isDrawerOpen = true"
  >
    <Icon name="lucide:menu" class="h-6 w-6" aria-hidden="true" />
  </button>
    </AppContainer>
  </header>

  <MobileDrawer v-model:open="isDrawerOpen" />
</template>