<script setup lang="ts">
/**
 * Fuge: eine Haarlinie, die sich zieht, sobald sie ins Bild kommt.
 * Ohne JavaScript oder bei reduzierter Bewegung ist sie sofort vollständig sichtbar.
 */
const el = ref<HTMLElement | null>(null);
const state = ref<'idle' | 'pending' | 'drawn'>('idle');

onMounted(() => {
  if (!el.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  const rect = el.value.getBoundingClientRect();
  if (rect.top < window.innerHeight) return; // bereits sichtbar: nichts verstecken

  state.value = 'pending';
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        state.value = 'drawn';
        observer.disconnect();
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  observer.observe(el.value);
  onBeforeUnmount(() => observer.disconnect());
});
</script>

<template>
  <hr
    ref="el"
    class="joint"
    :class="{ 'is-pending': state === 'pending', 'is-drawn': state === 'drawn' }"
    aria-hidden="true"
  />
</template>
