<script setup lang="ts">
const { t } = useI18n();
usePageSeo('projectsPage.meta.title', 'projectsPage.meta.description');

const caseStudy = (key: 'bank' | 'formelfritz' | 'andaction') => ({
  key,
  title: t(`projects.${key}.title`),
  summary: t(`projects.${key}.summary`),
  task: t(`projects.${key}.task`),
  solution: t(`projects.${key}.solution`),
  role: t(`projects.${key}.role`),
  href: key === 'bank' ? undefined : projectLinks[key],
  meta: key === 'bank' ? [t('projects.bank.client'), t('projects.bank.period')] : [t(`projects.${key}.kind`)],
});

const bank = computed(() => caseStudy('bank'));
const products = computed(() => [caseStudy('formelfritz'), caseStudy('andaction')]);
const websites = computed(() =>
  (['yoga', 'loosen'] as const).map((key) => ({
    key,
    title: t(`projects.${key}.title`),
    summary: t(`projects.${key}.summary`),
    href: projectLinks[key],
  })),
);
</script>

<template>
  <div>
    <header class="container page-head">
      <h1 class="page-title">{{ t('projectsPage.title') }}</h1>
      <p class="lead">{{ t('projectsPage.lead') }}</p>
    </header>

    <div class="container">
      <CaseStudy v-bind="bank" featured />
    </div>

    <section class="container section" aria-labelledby="products-title">
      <JointLine />
      <h2 id="products-title" class="section-title group-title">{{ t('projectsPage.products') }}</h2>
      <div class="cases">
        <CaseStudy v-for="product in products" :key="product.key" v-bind="product" />
      </div>
    </section>

    <section class="container section" aria-labelledby="websites-title">
      <JointLine />
      <h2 id="websites-title" class="section-title group-title">{{ t('projectsPage.websites') }}</h2>
      <ul role="list" class="sites">
        <li v-for="site in websites" :key="site.key" class="site">
          <h3 class="site__title">{{ site.title }}</h3>
          <p>{{ site.summary }}</p>
          <QuietLink :href="site.href">{{ t('projects.labels.visit') }}</QuietLink>
        </li>
      </ul>
    </section>

    <ContactClosing />
  </div>
</template>

<style scoped>
.group-title {
  margin-block: var(--space-xl);
}

.cases {
  display: grid;
  gap: var(--space-2xl);
}

.sites {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-xl);
}

.site {
  display: grid;
  gap: var(--space-s);
  justify-items: start;
  color: var(--text-soft);
}

.site__title {
  font-size: var(--step-2);
  color: var(--text);
}

@media (max-width: 60rem) {
  .sites {
    grid-template-columns: 1fr;
  }
}
</style>
