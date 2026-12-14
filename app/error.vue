<script setup lang="ts">
/**
 * Fehlerseite im Design der Seite, mit Kopf- und Fußzeile. 404 bekommt einen eigenen Text,
 * alle übrigen Fehler einen allgemeinen. Fehlerseiten werden nicht indexiert.
 */
import type { NuxtError } from '#app';

const props = defineProps<{ error: NuxtError }>();
const { t } = useI18n();
const localePath = useLocalePath();

const code = computed(() => props.error.statusCode ?? 500);
const kind = computed(() => (code.value === 404 ? 'notFound' : 'generic'));

useHead({
  title: () => t(`errorPage.${kind.value}.meta.title`),
  meta: [{ name: 'robots', content: 'noindex' }],
});
</script>

<template>
  <NuxtLayout>
    <div class="container page-head error">
      <p class="caps error__code">{{ t(`errorPage.${kind}.code`, { code }) }}</p>
      <h1 class="page-title">{{ t(`errorPage.${kind}.title`) }}</h1>
      <p class="lead">{{ t(`errorPage.${kind}.text`) }}</p>
      <div class="error__actions">
        <ActionLink :to="localePath('/')">{{ t('errorPage.home') }}</ActionLink>
        <QuietLink :to="localePath('/kontakt')">{{ t('errorPage.contact') }}</QuietLink>
      </div>
    </div>
  </NuxtLayout>
</template>

<style scoped>
.error {
  min-height: 60vh;
  align-content: center;
  justify-items: start;
}

.error__code {
  color: var(--muted);
}

.error__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-m) var(--space-l);
  margin-top: var(--space-s);
}
</style>
