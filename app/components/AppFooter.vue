<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
const year = new Date().getFullYear();
</script>

<template>
  <footer class="footer theme-dark">
    <hr class="joint footer__rule" aria-hidden="true" />
    <div class="container footer__inner">
      <div class="footer__brand">
        <p class="caps">Pascal Chorus</p>
        <p class="footer__tagline">{{ t('footer.tagline') }}</p>
        <p class="footer__contact">
          <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
          <a :href="contact.phoneHref">{{ contact.phone }}</a>
        </p>
      </div>

      <nav :aria-label="t('footer.social')">
        <h2 class="footer__heading caps">{{ t('footer.social') }}</h2>
        <ul role="list">
          <li v-for="link in socialLinks" :key="link.name">
            <a :href="link.href" target="_blank" rel="noopener me">{{ link.name }}</a>
          </li>
        </ul>
      </nav>

      <nav :aria-label="t('footer.legal')">
        <h2 class="footer__heading caps">{{ t('footer.legal') }}</h2>
        <ul role="list">
          <li>
            <NuxtLink :to="localePath('/impressum')">{{ t('footer.imprint') }}</NuxtLink>
          </li>
          <li>
            <NuxtLink :to="localePath('/datenschutz')">{{ t('footer.privacy') }}</NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
    <p class="container footer__copy">© {{ year }} Pascal Chorus</p>
  </footer>
</template>

<style scoped>
.footer {
}

.footer__rule {
  margin-inline: var(--page-pad);
}

.footer__inner {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: var(--space-l);
  padding-block: var(--space-xl) var(--space-l);
}

.footer__tagline {
  margin-top: var(--space-s);
  color: var(--muted);
  max-width: 32ch;
}

.footer__contact {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  margin-top: var(--space-m);
}

.footer__heading {
  margin-bottom: var(--space-s);
  color: var(--muted);
  font-size: var(--step--1);
}

.footer ul {
  margin: 0;
  display: grid;
  gap: 0.35rem;
}

.footer__copy {
  padding-bottom: var(--space-l);
  color: var(--muted);
  font-size: var(--step--1);
}

@media (max-width: 52rem) {
  .footer__inner {
    grid-template-columns: 1fr 1fr;
  }

  .footer__brand {
    grid-column: 1 / -1;
  }
}
</style>
