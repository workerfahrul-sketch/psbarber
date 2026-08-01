<script setup lang="ts">
/**
 * Wrapper di atas NuxtImg yang menampilkan placeholder profesional
 * ketika gambar gagal dimuat / tidak ditemukan — alih-alih ikon
 * broken-image bawaan browser yang terlihat murahan.
 */
interface Props {
  src: string
  alt: string
  width?: string | number
  height?: string | number
  sizes?: string
  aspect?: 'square' | 'video' | 'portrait' | 'auto'
  rounded?: string
  priority?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  aspect: 'auto',
  rounded: 'rounded-lg',
  priority: false,
})

const hasError = ref(false)

const aspectClass = {
  square: 'aspect-square',
  video: 'aspect-video',
  portrait: 'aspect-[3/4]',
  auto: '',
}

function onError() {
  hasError.value = true
}
</script>

<template>
  <div
    :class="[
      'relative overflow-hidden bg-primary-light',
      aspectClass[aspect],
      rounded,
    ]"
  >
    <NuxtImg
      v-if="!hasError"
      :src="src"
      :alt="alt"
      :width="width"
      :height="height"
      :sizes="sizes"
      format="webp"
      quality="80"
      :loading="priority ? undefined : 'lazy'"
      :fetchpriority="priority ? 'high' : undefined"
      :preload="priority || undefined"
      decoding="async"
      class="h-full w-full object-cover"
      @error="onError"
    />

    <div
      v-else
      class="flex h-full min-h-32 w-full flex-col items-center justify-center gap-2 border border-dashed border-gray/30 bg-primary-light px-4 py-8 text-center"
      role="img"
      :aria-label="`Gambar tidak ditemukan: ${alt}`"
    >
      <Icon name="lucide:image-off" class="h-7 w-7 text-gray" aria-hidden="true" />
      <p class="text-body-sm font-bold uppercase tracking-wide text-text-muted">
        404 — Gambar Tidak Ditemukan
      </p>
      <p class="max-w-[220px] text-caption text-gray">
        {{ alt }}
      </p>
    </div>
  </div>
</template>
