<script setup lang="ts">
const { portfolio, categories } = usePortfolio()

const activeCategory = ref('Semua')
const lightboxIndex = ref<number | null>(null)

const filtered = computed(() =>
  activeCategory.value === 'Semua'
    ? portfolio
    : portfolio.filter((item) => item.category === activeCategory.value),
)

function openLightbox(index: number) {
  lightboxIndex.value = index
}

function closeLightbox() {
  lightboxIndex.value = null
}

function nextImage() {
  if (lightboxIndex.value === null) return
  lightboxIndex.value = (lightboxIndex.value + 1) % filtered.value.length
}

function prevImage() {
  if (lightboxIndex.value === null) return
  lightboxIndex.value =
    (lightboxIndex.value - 1 + filtered.value.length) % filtered.value.length
}

function onKeydown(e: KeyboardEvent) {
  if (lightboxIndex.value === null) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowRight') nextImage()
  if (e.key === 'ArrowLeft') prevImage()
}

useBodyScrollLock(computed(() => lightboxIndex.value !== null))
</script>

<template>
  <SectionWrapper id="portofolio" background="light">
    <AppContainer size="wide">
      <SectionTitle
        eyebrow="Hasil Karya"
        title="Portofolio Potongan Rambut"
        description="Beberapa hasil karya capster kami — klik gambar untuk memperbesar."
      />

      <!-- Filter kategori -->
      <div class="mt-8 flex flex-wrap justify-center gap-2">
        <button
          v-for="category in categories"
          :key="category"
          type="button"
          :class="[
            'rounded-full px-4 py-2 text-body-sm transition-colors duration-200',
            activeCategory === category
              ? 'bg-gold text-primary-dark'
              : 'border border-primary/20 text-primary/70 hover:border-gold hover:text-gold',
          ]"
          @click="activeCategory = category"
        >
          {{ category }}
        </button>
      </div>

      <div class="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <button
          v-for="(item, index) in filtered"
          :key="item.slug"
          type="button"
          class="group relative block w-full text-left"
          :aria-label="`Perbesar gambar: ${item.alt}`"
          @click="openLightbox(index)"
        >
          <AppImage :src="item.image" :alt="item.alt" aspect="square" rounded="rounded-lg" />
          <span
            class="pointer-events-none absolute inset-0 flex items-center justify-center rounded-lg bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/40 group-hover:opacity-100"
          >
            <Icon name="lucide:zoom-in" class="h-6 w-6 text-white" aria-hidden="true" />
          </span>
        </button>
      </div>
    </AppContainer>

    <!-- Lightbox -->
    <Teleport to="body">
      <div
        v-if="lightboxIndex !== null"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        role="dialog"
        aria-modal="true"
        :aria-label="filtered[lightboxIndex]?.alt"
        @keydown="onKeydown"
        @click.self="closeLightbox"
      >
        <button
          type="button"
          aria-label="Tutup"
          class="absolute right-4 top-4 z-10 text-text hover:text-gold"
          @click="closeLightbox"
        >
          <Icon name="lucide:x" class="h-8 w-8" aria-hidden="true" />
        </button>

        <button
          type="button"
          aria-label="Gambar sebelumnya"
          class="absolute left-2 z-10 text-text hover:text-gold sm:left-6"
          @click="prevImage"
        >
          <Icon name="lucide:chevron-left" class="h-9 w-9" aria-hidden="true" />
        </button>

        <div class="max-h-[80vh] w-full max-w-2xl">
          <AppImage
            v-if="lightboxIndex !== null && filtered[lightboxIndex]"
            :src="filtered[lightboxIndex].image"
            :alt="filtered[lightboxIndex].alt"
            aspect="square"
            rounded="rounded-lg"
          />
          <p class="mt-4 text-center text-body-sm text-text-muted">
            {{ filtered[lightboxIndex]?.alt }}
          </p>
        </div>

        <button
          type="button"
          aria-label="Gambar selanjutnya"
          class="absolute right-2 z-10 text-text hover:text-gold sm:right-6"
          @click="nextImage"
        >
          <Icon name="lucide:chevron-right" class="h-9 w-9" aria-hidden="true" />
        </button>
      </div>
    </Teleport>
  </SectionWrapper>
</template>
