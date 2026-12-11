<script setup lang="ts">
const { t } = useI18n();
const messages = useMessages();
usePageSeo('servicesPage.meta.title', 'servicesPage.meta.description');

type Block = { title: string; text: string };
const services = computed(() =>
  serviceKeys.map((key) => ({
    key,
    anchor: serviceAnchors[key],
    name: t(`services.${key}.name`),
    claim: t(`services.${key}.claim`),
    intro: t(`servicesPage.${key}.intro`),
    blocks: messages<Block[]>(`servicesPage.${key}.blocks`),
  })),
);
const techGroups = computed(() => messages<{ name: string; items: string }[]>('servicesPage.tech.groups'));
</script>

<template>
  <div>
    <header class="container page-head">
      <h1 class="page-title">{{ t('servicesPage.title') }}</h1>
      <p class="lead">{{ t('servicesPage.lead') }}</p>
      <nav class="toc" :aria-label="t('home.hero.jump')">
        <a v-for="service in services" :key="service.key" :href="`#${service.anchor}`" class="toc__link caps">
          {{ service.name }} <ArrowIcon direction="down" />
        </a>
      </nav>
    </header>

    <section
      v-for="service in services"
      :id="service.anchor"
      :key="service.key"
      class="container service"
      :aria-labelledby="`${service.anchor}-title`"
    >
      <JointLine />
      <div class="service__grid">
        <div class="service__head">
          <h2 :id="`${service.anchor}-title`" class="service__name">{{ service.name }}</h2>
          <p class="service__claim">{{ service.claim }}</p>
          <p class="service__intro">{{ service.intro }}</p>
        </div>
        <div class="service__blocks">
          <article v-for="block in service.blocks" :key="block.title" class="block">
            <h3 class="block__title">{{ block.title }}</h3>
            <p>{{ block.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="container section" aria-labelledby="process-title">
      <JointLine />
      <div class="section-head process-head">
        <h2 id="process-title" class="section-title">{{ t('servicesPage.process.title') }}</h2>
        <p class="lead">{{ t('servicesPage.process.lead') }}</p>
      </div>
      <ProcessSteps />
      <p class="quality">{{ t('servicesPage.process.quality') }}</p>
    </section>

    <section class="container section tech" aria-labelledby="tech-title">
      <JointLine />
      <div class="section-head process-head">
        <h2 id="tech-title" class="section-title">{{ t('servicesPage.tech.title') }}</h2>
        <p class="lead">{{ t('servicesPage.tech.lead') }}</p>
      </div>
      <dl class="tech__list">
        <div v-for="group in techGroups" :key="group.name" class="tech__row">
          <dt class="caps">{{ group.name }}</dt>
          <dd>{{ group.items }}</dd>
        </div>
      </dl>
    </section>

    <ContactClosing />
  </div>
</template>

<style scoped>
.toc {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-s) var(--space-l);
  margin-top: var(--space-s);
}

.toc__link {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding-block: 0.5rem;
  color: var(--text);
  text-decoration: none;
}

.toc__link:hover {
  color: var(--accent-strong);
}

.service {
  padding-block: var(--space-xl) var(--space-l);
}

.service__grid {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: var(--space-xl);
  padding-top: var(--space-xl);
}

.service__head {
  display: grid;
  gap: var(--space-m);
  align-content: start;
  position: sticky;
  top: var(--space-l);
}

.service__name {
  font-size: var(--step-3);
}

.service__claim {
  font-size: var(--step-2);
  line-height: 1.2;
  text-wrap: balance;
}

.service__intro {
  color: var(--text-soft);
  font-size: var(--step-1);
  line-height: 1.55;
}

.service__blocks {
  display: grid;
  gap: var(--space-xl);
}

.block {
  display: grid;
  gap: var(--space-s);
  color: var(--text-soft);
  max-width: var(--measure);
}

.block__title {
  font-size: var(--step-2);
  color: var(--text);
}

.process-head {
  margin-top: var(--space-xl);
}

.quality {
  margin-top: var(--space-xl);
  max-width: var(--measure);
  color: var(--text-soft);
}

.tech__list {
  margin: 0;
  display: grid;
}

.tech__row {
  display: grid;
  grid-template-columns: minmax(10rem, 3fr) 9fr;
  gap: var(--space-s) var(--space-l);
  padding-block: var(--space-m);
  border-top: 1px solid var(--line);
}

.tech__row dt {
  color: var(--muted);
  padding-top: 0.2rem;
}

.tech__row dd {
  font-size: var(--step-1);
}

@media (max-width: 60rem) {
  .service__grid,
  .tech__row {
    grid-template-columns: 1fr;
  }

  .service__head {
    position: static;
  }
}
</style>
