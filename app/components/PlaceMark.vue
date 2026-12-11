<script setup lang="ts">
/** Die Ortsmarke aus der Karte: Herzogenrath als persönlicher Anker. */
defineProps<{ text: string }>();
</script>

<template>
  <p class="place">
    <span class="place__pin" aria-hidden="true"></span>
    {{ text }}
  </p>
</template>

<style scoped>
.place {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 500;
}

.place__pin {
  flex: none;
  width: 0.85rem;
  height: 0.85rem;
  border-radius: 50%;
  background: var(--road);
  box-shadow: 0 0 0 0.4rem rgba(224, 122, 63, 0.2);
}
</style>
