<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
const route = useRoute();
const open = ref(false);

const links = computed(() => [
  { to: localePath('/leistungen'), label: t('nav.services') },
  { to: localePath('/projekte'), label: t('nav.projects') },
  { to: localePath('/ueber-mich'), label: t('nav.about') },
  { to: localePath('/kontakt'), label: t('nav.contact') },
]);

watch(
  () => route.fullPath,
  () => {
    open.value = false;
  },
);
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <NuxtLink :to="localePath('/')" class="header__brand">Pascal Chorus</NuxtLink>

      <button class="header__toggle" type="button" :aria-expanded="open" aria-controls="main-nav" @click="open = !open">
        {{ open ? t('nav.close') : t('nav.menu') }}
      </button>

      <nav id="main-nav" class="header__nav" :class="{ 'is-open': open }" :aria-label="t('nav.main')">
        <ul role="list">
          <li v-for="link in links" :key="link.to">
            <NuxtLink :to="link.to" class="header__link">{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
    <hr class="joint" aria-hidden="true" />
  </header>
</template>

<style scoped>
.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-m);
  min-height: 5.5rem;
}

.header__brand {
  text-decoration: none;
  font-size: var(--step-1);
  font-weight: 700;
  letter-spacing: -0.01em;
}

.header__nav ul {
  display: flex;
  gap: clamp(1.5rem, 3vw, 2.75rem);
  margin: 0;
}

.header__link {
  display: inline-block;
  padding-block: 0.5rem;
  color: var(--text-soft);
  font-weight: 500;
  text-decoration: none;
  transition: color 200ms ease;
}

.header__link:hover,
.header__link.router-link-active {
  color: var(--text);
}

.header__link.router-link-active {
  text-decoration: underline;
  text-decoration-color: var(--accent);
  text-underline-offset: 0.6em;
}

.header__toggle {
  display: none;
  padding: 0.6rem 0;
  border: 0;
  background: none;
  color: var(--text);
  font-family: inherit;
  font-size: var(--step-0);
  font-weight: 500;
  cursor: pointer;
}

@media (max-width: 52rem) {
  .header__inner {
    flex-wrap: wrap;
  }

  .header__toggle {
    display: block;
  }

  .header__nav {
    display: none;
    flex-basis: 100%;
    padding-bottom: var(--space-m);
  }

  .header__nav.is-open {
    display: block;
  }

  .header__nav ul {
    flex-direction: column;
    gap: 0;
  }

  .header__link {
    padding-block: 0.85rem;
    font-size: var(--step-0);
  }
}
</style>
