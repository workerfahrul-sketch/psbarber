<script setup lang="ts">
import { drawerMenu } from '~/data/site.config'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ 'update:open': [value: boolean] }>()

const drawerRef = ref<HTMLElement | null>(null)

useBodyScrollLock(toRef(props, 'open'))

function close() {
  emit('update:open', false)
}

function onLinkClick() {
  close()
}

// Tutup dengan tombol ESC
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
}

// Focus trap sederhana: saat drawer terbuka, pindahkan fokus ke elemen pertama
watch(() => props.open, async (isOpen) => {
  if (isOpen) {
    await nextTick()
    const firstFocusable = drawerRef.value?.querySelector<HTMLElement>('a, button')
    firstFocusable?.focus()
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="open"
        class="fixed inset-0 z-50 bg-background/70 backdrop-blur-sm"
        @click="close"
        @keydown="onKeydown"
      />
    </Transition>

    <Transition name="slide-right">
      <aside
        v-if="open"
        ref="drawerRef"
        role="dialog"
        aria-modal="true"
        aria-label="Menu navigasi"
        class="fixed top-0 right-0 z-50 h-full w-[80%] max-w-sm bg-primary shadow-card flex flex-col"
        @keydown="onKeydown"
      >
        <div class="flex justify-end p-6">
          <button aria-label="Tutup menu" @click="close">
            <Icon name="lucide:x" class="w-6 h-6 text-gold" />
          </button>
        </div>

        <nav class="flex flex-col gap-1 px-8 overflow-y-auto" aria-label="Menu lengkap">
          <a
            v-for="item in drawerMenu"
            :key="item.href"
            :href="item.href"
            class="py-3 text-body-lg text-text border-b border-gray/10 hover:text-gold transition-colors"
            :class="{ 'mt-4 text-center rounded bg-gold text-primary-dark border-none font-medium hover:text-primary-dark': item.isCta }"
            @click="onLinkClick"
          >
            {{ item.label }}
          </a>
        </nav>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.slide-right-enter-active, .slide-right-leave-active {
  transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}
.slide-right-enter-from, .slide-right-leave-to { transform: translateX(100%); }
</style>