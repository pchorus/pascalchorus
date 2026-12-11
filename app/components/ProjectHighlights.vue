<script setup lang="ts">
/** Startseite: das Bankprojekt groß, die übrigen Projekte als ruhige Liste. */
const { t } = useI18n();
const messages = useMessages();
const localePath = useLocalePath();

const facts = computed(() => messages<string[]>('projects.bank.facts'));
const others = computed(() =>
  (['formelfritz', 'andaction', 'yoga', 'loosen'] as const).map((key) => ({
    key,
    href: projectLinks[key],
    title: t(`projects.${key}.title`),
    kind: t(`projects.${key}.kind`),
    summary: t(`projects.${key}.summary`),
  })),
);
</script>

<template>
  <div class="projects">
    <article class="feature">
      <h3 class="feature__title">{{ t('projects.bank.title') }}</h3>
      <p class="feature__meta caps">
        <span>{{ t('projects.bank.client') }}</span>
        <span>{{ t('projects.bank.period') }}</span>
      </p>
      <p class="feature__summary">{{ t('projects.bank.summary') }}</p>
      <ul role="list" class="feature__facts">
        <li v-for="fact in facts" :key="fact">{{ fact }}</li>
      </ul>
    </article>

    <ul role="list" class="list">
      <li v-for="project in others" :key="project.key" class="list__item">
        <JointLine />
        <div class="list__row">
          <a :href="project.href" target="_blank" rel="noopener" class="list__title">
            {{ project.title }}<ArrowIcon direction="up-right" />
          </a>
          <span class="list__kind caps">{{ project.kind }}</span>
          <p class="list__summary">{{ project.summary }}</p>
        </div>
      </li>
    </ul>

    <QuietLink :to="localePath('/projekte')">{{ t('cta.projects') }}</QuietLink>
  </div>
</template>

<style scoped>
.projects {
  display: grid;
  gap: var(--space-xl);
  justify-items: start;
}

.feature {
  display: grid;
  gap: var(--space-m);
  width: 100%;
  padding: var(--space-xl) var(--space-l);
  background: var(--bg-raised);
  border: 1px solid var(--line);
}

.feature__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 2rem;
  color: var(--muted);
}

.feature__title {
  font-size: var(--step-3);
  max-width: 22ch;
}

.feature__summary {
  max-width: var(--measure);
  color: var(--text-soft);
  font-size: var(--step-1);
  line-height: 1.55;
}

.feature__facts {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 2.5rem;
}

.feature__facts li {
  display: flex;
  gap: 0.75rem;
  align-items: baseline;
}

.feature__facts li::before {
  content: '';
  flex: none;
  width: 0.5rem;
  height: 0.5rem;
  background: var(--text);
  transform: translateY(-0.1em);
}

.list {
  margin: 0;
  width: 100%;
}

.list__row {
  display: grid;
  grid-template-columns: 4fr 2fr 6fr;
  gap: var(--space-s) var(--space-l);
  padding-block: var(--space-m);
  align-items: baseline;
}

.list__title {
  display: inline-flex;
  gap: 0.5rem;
  align-items: center;
  font-size: var(--step-2);
  font-weight: 400;
  text-decoration: none;
  justify-self: start;
}

.list__title:hover {
  color: var(--accent-strong);
}

.list__kind {
  color: var(--muted);
}

.list__summary {
  color: var(--text-soft);
}

@media (max-width: 40rem) {
  .feature {
    padding: var(--space-l) var(--space-m);
  }
}

@media (max-width: 60rem) {
  .list__row {
    grid-template-columns: 1fr;
  }
}
</style>
