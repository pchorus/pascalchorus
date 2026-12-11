<script setup lang="ts">
/** Fallstudie: Aufgabe, Lösung, Rolle. Die hervorgehobene Variante liegt auf einer eigenen Steinplatte. */
defineProps<{
  title: string;
  summary: string;
  task: string;
  solution: string;
  role: string;
  meta: string[];
  href?: string;
  featured?: boolean;
}>();
const { t } = useI18n();
</script>

<template>
  <article class="case" :class="{ 'case--featured': featured }">
    <div class="case__head">
      <component :is="featured ? 'h2' : 'h3'" class="case__title">{{ title }}</component>
      <p class="case__meta caps">
        <span v-for="item in meta" :key="item">{{ item }}</span>
      </p>
      <p class="case__summary">{{ summary }}</p>
      <QuietLink v-if="href" :href="href">{{ t('projects.labels.visit') }}</QuietLink>
    </div>
    <dl class="case__facts">
      <div>
        <dt class="caps">{{ t('projects.labels.task') }}</dt>
        <dd>{{ task }}</dd>
      </div>
      <div>
        <dt class="caps">{{ t('projects.labels.solution') }}</dt>
        <dd>{{ solution }}</dd>
      </div>
      <div>
        <dt class="caps">{{ t('projects.labels.role') }}</dt>
        <dd>{{ role }}</dd>
      </div>
    </dl>
  </article>
</template>

<style scoped>
.case {
  display: grid;
  grid-template-columns: 6fr 5fr;
  gap: var(--space-xl);
}

.case--featured {
  padding: var(--space-xl) var(--space-l);
  background: var(--bg-raised);
  border: 1px solid var(--line);
}

.case__head {
  display: grid;
  gap: var(--space-m);
  align-content: start;
  justify-items: start;
}

.case__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 2rem;
  color: var(--muted);
}

.case__title {
  font-size: var(--step-3);
}

.case__summary {
  font-size: var(--step-1);
  line-height: 1.55;
  color: var(--text-soft);
}

.case__facts {
  margin: 0;
  display: grid;
  gap: var(--space-m);
  align-content: start;
}

.case__facts div {
  display: grid;
  gap: 0.4rem;
  padding-top: var(--space-s);
  border-top: 1px solid var(--line);
}

.case__facts dt {
  color: var(--muted);
}

.case__facts dd {
  color: var(--text-soft);
}

@media (max-width: 60rem) {
  .case {
    grid-template-columns: 1fr;
    gap: var(--space-l);
  }

  .case--featured {
    padding: var(--space-l) var(--space-m);
  }
}

@media (max-width: 40rem) {
  .case--featured {
    padding: var(--space-l) var(--space-m);
  }
}
</style>
