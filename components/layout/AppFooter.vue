<script setup lang="ts">
import { siteConfig, drawerMenu, socialLinks } from '~/data/site.config'

const year = new Date().getFullYear()
// Ambil beberapa quick link saja (bukan semua 11 item Drawer)
const quickLinks = drawerMenu.filter((item) => !item.isCta).slice(0, 6)
</script>

<template>
  <footer class="bg-primary-dark text-text pt-20 pb-8">
    <AppContainer size="wide" class="grid grid-cols-1 md:grid-cols-4 gap-12">
      <!-- Logo & Deskripsi -->
      <div class="md:col-span-2">
        <p class="font-display text-h4 text-text">{{ siteConfig.name }}</p>
        <p class="text-body-sm text-text-muted mt-4 max-w-sm leading-relaxed">
          {{ siteConfig.description }}
        </p>
        <div class="flex gap-4 mt-6">
          <a
            v-for="social in socialLinks"
            :key="social.label"
            :href="social.href"
            :aria-label="social.label"
            target="_blank"
            rel="noopener noreferrer"
            class="w-10 h-10 rounded-full border border-gray/30 flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
          >
            <Icon :name="social.icon" class="w-4 h-4" />
          </a>
        </div>
      </div>

      <!-- Quick Link -->
      <div>
        <p class="font-accent text-caption tracking-widest uppercase text-gold mb-4">Quick Link</p>
        <ul class="flex flex-col gap-2">
          <li v-for="item in quickLinks" :key="item.href">
            <a :href="item.href" class="text-body-sm text-text-muted hover:text-gold transition-colors">
              {{ item.label }}
            </a>
          </li>
        </ul>
      </div>

      <!-- Kontak -->
      <div>
        <p class="font-accent text-caption tracking-widest uppercase text-gold mb-4">Kontak</p>
        <ul class="flex flex-col gap-2 text-body-sm text-text-muted">
          <li>{{ siteConfig.address }}</li>
          <li>{{ siteConfig.email }}</li>
          <li>{{ siteConfig.openHours }}</li>
        </ul>
      </div>
    </AppContainer>

    <div class="border-t border-gray/10 mt-16 pt-6">
      <AppContainer size="wide">
        <p class="text-caption text-text-muted text-center">
          © {{ year }} {{ siteConfig.name }}. Seluruh hak cipta dilindungi.
        </p>
      </AppContainer>
    </div>
  </footer>
</template>