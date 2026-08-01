<script setup lang="ts">
interface Props {
  as?: 'h1' | 'h2' | 'h3' | 'h4'
  variant?: 'display' | 'section' | 'sub'
  align?: 'left' | 'center'
}
const props = withDefaults(defineProps<Props>(), {
  as: 'h2', variant: 'section', align: 'left',
})

const variantClass = {
  display: 'font-display font-extrabold text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.1] tracking-tight',
  section: 'font-display font-bold text-[clamp(1.5rem,3.5vw,2.25rem)] leading-tight tracking-tight',
  sub: 'font-display font-semibold text-[clamp(1.125rem,2vw,1.375rem)] leading-snug',
}
</script>

<template>
  <!--
    Sengaja TIDAK hardcode warna teks di sini. Warna mengikuti (inherit)
    warna ambient yang di-set oleh SectionWrapper di section pembungkusnya
    (text-text untuk section gelap, text-primary untuk section cream) —
    supaya heading selalu kontras baik di background gelap maupun cream.
  -->
  <component :is="as" :class="[variantClass[props.variant], align === 'center' ? 'text-center' : 'text-left']">
    <slot />
  </component>
</template>