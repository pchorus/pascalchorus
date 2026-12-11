<script setup lang="ts">
/** Die Hauptaktion: eine moosgrüne Pille. */
defineProps<{ to: string }>();
</script>

<template>
  <NuxtLink :to="to" class="action-link">
    <span><slot /></span>
    <ArrowIcon />
  </NuxtLink>
</template>

<style scoped>
.action-link {
  display: inline-flex;
  align-items: center;
  gap: 0.85rem;
  padding: 1rem 1.75rem;
  border-radius: 999px;
  background: var(--accent);
  color: var(--on-accent);
  font-size: var(--step-0);
  font-weight: 500;
  text-decoration: none;
  transition: background-color 250ms var(--ease-out);
}

.action-link:hover {
  background: var(--accent-strong);
}

.action-link:hover :deep(.arrow) {
  transform: translateX(4px);
}
</style>
