<script setup lang="ts">
import { siteConfig } from '~/data/site.config'

const props = defineProps<{
  error: {
    statusCode: number
    statusMessage?: string
    message?: string
  }
}>()

const isNotFound = computed(() => props.error.statusCode === 404)

useSeoMeta({
  title: isNotFound.value ? 'Halaman Tidak Ditemukan' : 'Terjadi Kesalahan',
  description: 'Halaman yang kamu cari tidak tersedia atau sudah dipindahkan.',
  robots: 'noindex, nofollow',
})

function handleError() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
    <p class="font-accent text-[6rem] leading-none text-gold sm:text-[8rem]">
      {{ error.statusCode }}
    </p>

    <p class="mt-2 text-body-sm font-bold uppercase tracking-[0.2em] text-text-muted">
      {{ isNotFound ? '404 — Halaman Tidak Ditemukan' : 'Terjadi Kesalahan' }}
    </p>

    <AppHeading as="h1" variant="section" align="center" class="mt-6 max-w-lg">
      {{
        isNotFound
          ? 'Ups, halaman yang kamu cari sepertinya sudah pindah tempat duduk.'
          : 'Ada yang tidak beres di sisi kami.'
      }}
    </AppHeading>

    <p class="mt-3 max-w-md text-body text-text-muted">
      {{
        isNotFound
          ? 'Coba kembali ke beranda, atau hubungi kami langsung via WhatsApp kalau butuh bantuan booking.'
          : 'Silakan coba lagi beberapa saat, atau kembali ke halaman utama.'
      }}
    </p>

    <div class="mt-8 flex flex-col gap-4 sm:flex-row">
      <AppButton variant="primary" size="lg" @click="handleError">
        Kembali ke Beranda
      </AppButton>
      <AppButton
        variant="outline"
        size="lg"
        as="a"
        :href="`https://wa.me/${siteConfig.whatsapp.number}`"
        target="_blank"
        rel="noopener noreferrer"
      >
        Hubungi via WhatsApp
      </AppButton>
    </div>
  </div>
</template>
