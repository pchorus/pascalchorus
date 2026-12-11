<script setup lang="ts">
withDefaults(defineProps<{ direction?: 'right' | 'down' | 'up-right' }>(), { direction: 'right' });
</script>

<template>
  <svg class="arrow" :class="`arrow--${direction}`" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
    <path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" />
  </svg>
</template>

<style scoped>
.arrow {
  width: 1em;
  height: 1em;
  flex: none;
  transition: transform 300ms var(--ease-out);
}

.arrow--down {
  rotate: 90deg;
}

.arrow--up-right {
  rotate: -45deg;
}
</style>
