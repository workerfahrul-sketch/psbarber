<template>
  <div class="relative bg-background min-h-screen">
    <a href="#main-content" class="skip-link">Lompat ke konten utama</a>

    <AppNavbar />

    <main id="main-content">
      <slot />
    </main>

    <AppFooter />
    <ScrollToTop />
    <FloatingWhatsapp />
  </div>
</template>