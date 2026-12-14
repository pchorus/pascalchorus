<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
usePageSeo('home.meta.title', 'home.meta.description');

const band = computed(() =>
  serviceKeys.map((key) => ({
    key,
    anchor: serviceAnchors[key],
    name: t(`services.${key}.name`),
    short: t(`services.${key}.short`),
  })),
);
</script>

<template>
  <div>
    <section class="hero" aria-labelledby="hero-title">
      <div class="container hero__inner">
        <div class="hero__text">
          <h1 id="hero-title" class="hero__title">
            {{ t('home.hero.titleStart') }} <strong>{{ t('home.hero.titleEnd') }}</strong>
          </h1>
          <p class="hero__lead lead">{{ t('home.hero.lead') }}</p>
          <div class="hero__actions">
            <ActionLink :to="localePath('/kontakt')">{{ t('cta.primary') }}</ActionLink>
            <QuietLink :to="localePath('/leistungen')">{{ t('cta.services') }}</QuietLink>
          </div>
          <p class="hero__note">{{ t('home.hero.note') }}</p>
        </div>
        <RegionMap class="hero__map" :label="t('home.hero.map')" />
      </div>

      <nav class="band theme-dark" :aria-label="t('home.hero.jump')">
        <div class="container">
          <ul role="list" class="band__list">
            <li v-for="item in band" :key="item.key">
              <a :href="`#${item.anchor}`" class="band__link">
                <span class="band__name">{{ item.name }}</span>
                <span class="band__short">{{ item.short }}</span>
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </section>

    <section class="section container" aria-labelledby="services-title">
      <div class="section-head">
        <h2 id="services-title" class="section-title">{{ t('home.services.title') }}</h2>
        <p class="lead">{{ t('home.services.lead') }}</p>
      </div>
      <ServiceOverview />
    </section>

    <AiSection />

    <section class="section container" aria-labelledby="projects-title">
      <div class="section-head">
        <h2 id="projects-title" class="section-title">{{ t('home.projects.title') }}</h2>
        <p class="lead">{{ t('home.projects.lead') }}</p>
      </div>
      <ProjectHighlights />
    </section>

    <section class="section container" aria-labelledby="process-title">
      <div class="section-head">
        <h2 id="process-title" class="section-title">{{ t('home.process.title') }}</h2>
        <p class="lead">{{ t('home.process.lead') }}</p>
      </div>
      <ProcessSteps />
      <p class="process-note">{{ t('home.process.note') }}</p>
    </section>

    <section class="section container about" aria-labelledby="about-title">
      <PortraitPicture class="about__portrait" :alt="t('aboutPage.portraitAlt')" />
      <div class="about__text">
        <h2 id="about-title" class="section-title">{{ t('home.about.title') }}</h2>
        <PlaceMark :text="t('home.about.place')" />
        <p class="lead">{{ t('home.about.text') }}</p>
        <p class="about__tech">{{ t('home.about.tech') }}</p>
        <QuietLink :to="localePath('/ueber-mich')">{{ t('cta.about') }}</QuietLink>
      </div>
    </section>

    <ContactClosing />
  </div>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-rows: 1fr auto;
  min-height: calc(100svh - 5.5rem);
  overflow: hidden;
}

.hero__inner {
  display: grid;
  grid-template-columns: 6fr 6fr;
  gap: var(--space-l);
  align-items: center;
  padding-block: clamp(1.5rem, 5svh, 3.5rem);
}

.hero__text {
  display: grid;
  gap: clamp(1.25rem, 3.5svh, 2.25rem);
  justify-items: start;
}

.hero__title {
  font-size: min(var(--step-4), 10svh);
  line-height: 1.04;
  max-width: 14ch;
}

.hero__lead {
  max-width: 44ch;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-m) var(--space-l);
}

.hero__note {
  color: var(--muted);
  max-width: 44ch;
}

.hero__map {
  max-height: 72svh;
  margin-right: calc(-1 * var(--page-pad));
}

.band__list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-block: 0;
}

.band__list li + li {
  border-left: 1px solid var(--line);
}

.band__link {
  display: grid;
  gap: 0.2rem;
  padding: 1.5rem var(--space-l);
  text-decoration: none;
}

.band__list li:first-child .band__link {
  padding-left: 0;
}

.band__name {
  font-size: var(--step-2);
  font-weight: 700;
  letter-spacing: -0.01em;
}

.band__short {
  color: var(--muted);
  font-size: var(--step--1);
}

.band__link:hover .band__name {
  color: var(--accent-strong);
}

.process-note {
  margin-top: var(--space-xl);
  max-width: var(--measure);
  color: var(--muted);
}

.about {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: var(--space-xl);
  align-items: center;
}

.about__text {
  display: grid;
  gap: var(--space-m);
  justify-items: start;
}

.about__tech {
  color: var(--muted);
}

@media (max-width: 60rem) {
  .hero__inner {
    grid-template-columns: 1fr;
  }

  .hero__map {
    max-height: none;
    margin-right: 0;
  }

  .band__list {
    grid-template-columns: 1fr;
  }

  .band__list li + li {
    border-left: 0;
    border-top: 1px solid var(--line);
  }

  .band__link,
  .band__list li:first-child .band__link {
    padding: 1.1rem 0;
  }

  .about {
    grid-template-columns: 1fr;
  }

  .about__portrait {
    max-width: 26rem;
  }
}
</style>
