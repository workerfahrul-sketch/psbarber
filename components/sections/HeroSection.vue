<script setup lang="ts">
import { heroContent } from '~/data/hero.data'

// Jika foto hero belum tersedia / gagal dimuat, tampilkan state 404 yang
// tetap terlihat rapi & bermerek — bukan ikon broken-image bawaan browser.
const hasImageError = ref(false)
function onHeroImageError() {
    hasImageError.value = true
}
</script>

<template>
    <section id="beranda"
        class="relative flex min-h-screen items-center overflow-hidden bg-background pb-16 pt-28 md:pb-20 md:pt-32">
        <div class="absolute inset-0 -z-10">
            <NuxtImg v-if="!hasImageError" :src="heroContent.image.src" :alt="heroContent.image.alt"
                class="h-full w-full object-cover opacity-40" sizes="sm:100vw md:100vw lg:100vw" format="webp"
                quality="80" preload fetchpriority="high" @error="onHeroImageError" />

            <!-- Fallback ketika foto belum tersedia -->
            <div v-else class="relative flex h-full w-full items-center justify-center bg-primary">
                <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,162,39,0.12),transparent_65%)]" />
                <div class="absolute inset-4 rounded-lg border border-dashed border-gold/25 sm:inset-8" />
                <div class="relative flex flex-col items-center gap-3 px-6 text-center" role="img"
                    :aria-label="`Gambar tidak ditemukan: ${heroContent.image.alt}`">
                    <Icon name="lucide:image-off" class="h-8 w-8 text-gold/50" aria-hidden="true" />
                    <p class="text-body-sm font-bold uppercase tracking-[0.15em] text-text-muted">
                        404 — Gambar Tidak Ditemukan
                    </p>
                </div>
            </div>

            <div class="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/45" />
            <div class="absolute inset-0 bg-background/25" />
        </div>

        <AppContainer size="wide">
            <div class="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
                <!-- Emblem ala label barbershop klasik -->
                <div class="flex flex-col items-center gap-1.5">
                    <span class="font-accent text-caption tracking-[0.3em] text-gold">BARBERSHOP</span>
                    <div class="flex items-center gap-3">
                        <Icon name="lucide:scissors" class="h-4 w-4 -scale-x-100 text-gold/70" aria-hidden="true" />
                        <span class="text-caption tracking-[0.2em] text-text-muted">EST. 2018</span>
                        <Icon name="lucide:scissors" class="h-4 w-4 text-gold/70" aria-hidden="true" />
                    </div>
                </div>

                <AppHeading as="h1" variant="display" align="center" class="uppercase">
                    {{ heroContent.title }}
                    <span class="text-gold">{{ heroContent.highlight }}</span>
                </AppHeading>

                <p class="max-w-narrow text-body-lg text-text-muted">
                    {{ heroContent.description }}
                </p>

                <div class="mt-2 flex flex-col gap-4 sm:flex-row">
                    <AppButton variant="primary" size="lg" as="a" :href="heroContent.primaryCta.href">
                        {{ heroContent.primaryCta.label }}
                    </AppButton>
                    <AppButton variant="outline" size="lg" as="a" :href="heroContent.secondaryCta.href">
                        {{ heroContent.secondaryCta.label }}
                    </AppButton>
                </div>
            </div>
        </AppContainer>

        <!-- Dot pagination dekoratif -->
        <div class="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-2" aria-hidden="true">
            <span class="h-1.5 w-6 rounded-full bg-gold" />
            <span class="h-1.5 w-1.5 rounded-full bg-text-muted/40" />
            <span class="h-1.5 w-1.5 rounded-full bg-text-muted/40" />
        </div>
    </section>
</template>