<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
  <div class="layout">
    <a href="#inhalt" class="skip-link">{{ t('nav.skip') }}</a>
    <AppHeader />
    <main id="inhalt" tabindex="-1">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex: 1;
}

main:focus {
  outline: none;
}

.skip-link {
  position: absolute;
  left: 1rem;
  top: -4rem;
  z-index: 10;
  padding: 0.75rem 1rem;
  background: var(--text);
  color: var(--bg);
}

.skip-link:focus {
  top: 1rem;
}
</style>
