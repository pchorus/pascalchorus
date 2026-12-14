<script setup lang="ts">
/** Abschluss jeder Seite: Einladung zum Erstgespräch, mit direktem Draht. Dunkler Waldgrund. */
const { t } = useI18n();
const localePath = useLocalePath();
</script>

<template>
  <section class="closing theme-dark" aria-labelledby="closing-title">
    <ContourField side="left" />
    <div class="container closing__inner">
      <h2 id="closing-title" class="closing__title">{{ t('home.contact.title') }}</h2>
      <div class="closing__body">
        <p class="lead">{{ t('home.contact.text') }}</p>
        <ActionLink :to="localePath('/kontakt')">{{ t('cta.primary') }}</ActionLink>
        <p class="closing__direct">
          <a :href="contact.phoneHref">{{ contact.phone }}</a>
          <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.closing {
  position: relative;
  overflow: hidden;
  margin-top: var(--space-xl);
  padding-block: var(--space-2xl);
}

.closing__inner {
  position: relative;
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: var(--space-l);
  align-items: start;
}

.closing__title {
  font-size: var(--step-4);
  max-width: 16ch;
}

.closing__body {
  display: grid;
  gap: var(--space-l);
  justify-items: start;
  padding-top: 0.5rem;
}

.closing__direct {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 2rem;
  font-size: var(--step-1);
}

@media (max-width: 60rem) {
  .closing__inner {
    grid-template-columns: 1fr;
  }
}
</style>
