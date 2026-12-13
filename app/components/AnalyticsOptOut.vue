<script setup lang="ts">
/**
 * Widerspruch gegen die Besucherstatistik: setzt bzw. entfernt den Eintrag „plausible_ignore“ im
 * localStorage, den das Plausible-Skript vor jedem Ereignis prüft. Gilt für diesen Browser.
 * Ohne JavaScript wird nichts erfasst; der Schalter erscheint dann auch nicht.
 */
const STORAGE_KEY = 'plausible_ignore';
const { t } = useI18n();

const ready = ref(false);
const excluded = ref(false);

onMounted(() => {
  excluded.value = localStorage.getItem(STORAGE_KEY) === 'true';
  ready.value = true;
});

function toggle() {
  if (excluded.value) localStorage.removeItem(STORAGE_KEY);
  else localStorage.setItem(STORAGE_KEY, 'true');
  excluded.value = !excluded.value;
}
</script>

<template>
  <div v-if="ready" class="opt-out">
    <p role="status">
      {{ excluded ? t('privacyPage.optOut.excluded') : t('privacyPage.optOut.included') }}
    </p>
    <button type="button" class="opt-out__button" @click="toggle">
      {{ excluded ? t('privacyPage.optOut.allow') : t('privacyPage.optOut.exclude') }}
    </button>
  </div>
</template>

<style scoped>
.opt-out {
  display: grid;
  gap: var(--space-s);
  justify-items: start;
  margin-block: 1.25em;
  padding: var(--space-m);
  background: var(--bg-raised);
  border-radius: 6px;
}

.opt-out p {
  margin: 0;
}

.opt-out__button {
  padding: 0.7rem 1.4rem;
  border: 1px solid var(--accent);
  border-radius: 999px;
  background: transparent;
  color: var(--accent);
  font: inherit;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 200ms ease,
    color 200ms ease;
}

.opt-out__button:hover {
  background: var(--accent);
  color: var(--on-accent);
}

.opt-out__button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
</style>
