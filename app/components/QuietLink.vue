<script setup lang="ts">
/** Sekundärer Link mit Pfeil, für interne (to) oder externe (href) Ziele. */
defineProps<{ to?: string; href?: string }>();
</script>

<template>
  <a v-if="href" :href="href" class="quiet-link" target="_blank" rel="noopener">
    <span><slot /></span>
    <ArrowIcon direction="up-right" />
  </a>
  <NuxtLink v-else :to="to" class="quiet-link">
    <span><slot /></span>
    <ArrowIcon />
  </NuxtLink>
</template>

<style scoped>
.quiet-link {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding-block: 0.4rem;
  color: var(--text);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--line);
}

.quiet-link:hover {
  text-decoration-color: var(--text);
}

.quiet-link:hover :deep(.arrow--right) {
  transform: translateX(4px);
}
</style>
