<script setup lang="ts">
import { siteConfig } from '~/data/site.config'
</script>

<template>
  <SectionWrapper id="tentang" background="dark">
    <AppContainer size="wide">
      <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div class="order-2 lg:order-1">
          <AppImage
            src="/images/about/about-barbershop.jpg"
            alt="Suasana interior Piston Barbershop yang modern dan elegan"
            aspect="video"
            rounded="rounded-lg"
          />
        </div>

        <div class="order-1 flex flex-col gap-5 lg:order-2">
          <span class="font-accent text-caption uppercase tracking-[0.15em] text-gold">
            Tentang Kami
          </span>
          <AppHeading as="h2" variant="section">
            Mengenal {{ siteConfig.name }} Lebih Dekat
          </AppHeading>
          <AppDivider align="left" />
          <p class="text-body-lg text-text-muted leading-relaxed">
            {{ siteConfig.description }}
          </p>
          <p class="text-body text-text-muted leading-relaxed">
            Sejak 2018, kami berkomitmen menghadirkan layanan grooming pria terbaik
            dengan memadukan teknik modern dan sentuhan personal. Setiap capster kami
            dilatih untuk memahami karakter wajah dan gaya rambut yang paling cocok
            untuk setiap klien, sehingga hasil akhirnya selalu maksimal dan sesuai
            harapan.
          </p>

          <ul class="mt-2 flex flex-col gap-3">
            <li class="flex items-start gap-3">
              <Icon name="lucide:check-circle-2" class="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <span class="text-body text-text-muted">Konsultasi gaya rambut gratis sebelum potong</span>
            </li>
            <li class="flex items-start gap-3">
              <Icon name="lucide:check-circle-2" class="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <span class="text-body text-text-muted">Peralatan disterilkan setiap pergantian klien</span>
            </li>
            <li class="flex items-start gap-3">
              <Icon name="lucide:check-circle-2" class="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <span class="text-body text-text-muted">Suasana nyaman dengan musik & AC di setiap cabang</span>
            </li>
          </ul>

          <AppButton variant="outline" size="md" as="a" href="#layanan" class="mt-4 w-fit">
            Lihat Semua Layanan
          </AppButton>
        </div>
      </div>
    </AppContainer>
  </SectionWrapper>
</template>
