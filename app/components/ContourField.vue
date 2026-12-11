<script setup lang="ts">
/** Ruhige Höhenlinien als Grund dunkler Abschnitte – die Kartenwelt läuft unter dem Inhalt weiter. */
withDefaults(defineProps<{ side?: 'left' | 'right' }>(), { side: 'right' });

const lines = Array.from({ length: 9 }, (_, i) => {
  const o = i * 34;
  return `M-20 ${420 - o} C180 ${360 - o} 300 ${440 - o} 480 ${380 - o} S780 ${250 - o} 1020 ${300 - o}`;
});
</script>

<template>
  <svg
    class="contours"
    :class="`contours--${side}`"
    viewBox="0 0 1000 440"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path v-for="(d, i) in lines" :key="i" :d="d" />
  </svg>
</template>

<style scoped>
.contours {
  position: absolute;
  inset: auto 0 0 auto;
  width: min(70rem, 90%);
  height: 70%;
  pointer-events: none;
}

.contours--left {
  inset: auto auto 0 0;
  transform: scaleX(-1);
}

.contours path {
  fill: none;
  stroke: var(--contour);
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
  opacity: 0.16;
}
</style>
