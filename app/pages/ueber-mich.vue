<script setup lang="ts">
const { t } = useI18n();
const messages = useMessages();
usePageSeo('aboutPage.meta.title', 'aboutPage.meta.description');

const paragraphs = computed(() => messages<string[]>('aboutPage.paragraphs'));
const skills = computed(() => messages<{ name: string; items: string }[]>('aboutPage.skills.groups'));
const career = computed(() => messages<{ period: string; text: string }[]>('aboutPage.career.entries'));
</script>

<template>
  <div>
    <div class="container intro">
      <header class="page-head intro__text">
        <h1 class="page-title">{{ t('aboutPage.title') }}</h1>
        <div class="prose">
          <p v-for="paragraph in paragraphs" :key="paragraph">{{ paragraph }}</p>
        </div>
      </header>
      <PortraitPicture class="intro__portrait" :alt="t('aboutPage.portraitAlt')" eager />
    </div>

    <section class="container section" aria-labelledby="career-title">
      <JointLine />
      <h2 id="career-title" class="section-title list-title">{{ t('aboutPage.career.title') }}</h2>
      <ol role="list" class="timeline">
        <li v-for="entry in career" :key="entry.period" class="timeline__row">
          <span class="timeline__period">{{ entry.period }}</span>
          <span class="timeline__text">{{ entry.text }}</span>
        </li>
      </ol>
    </section>

    <section class="container section" aria-labelledby="skills-title">
      <JointLine />
      <h2 id="skills-title" class="section-title list-title">{{ t('aboutPage.skills.title') }}</h2>
      <dl class="skills">
        <div v-for="group in skills" :key="group.name" class="skills__row">
          <dt class="caps">{{ group.name }}</dt>
          <dd>{{ group.items }}</dd>
        </div>
      </dl>
    </section>

    <ContactClosing />
  </div>
</template>

<style scoped>
.intro {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: var(--space-xl);
  align-items: start;
}

.intro__portrait {
  margin-top: clamp(3rem, 2rem + 6vw, 8rem);
}

.list-title {
  margin-block: var(--space-xl);
}

.timeline,
.skills {
  margin: 0;
}

.timeline__row,
.skills__row {
  display: grid;
  grid-template-columns: minmax(10rem, 3fr) 9fr;
  gap: var(--space-xs) var(--space-l);
  padding-block: var(--space-m);
  border-top: 1px solid var(--line);
}

.timeline__period,
.skills__row dt {
  color: var(--muted);
}

.timeline__period {
  font-variant-numeric: tabular-nums;
}

.timeline__text,
.skills__row dd {
  font-size: var(--step-1);
}

.skills__row dt {
  padding-top: 0.2rem;
}

@media (max-width: 60rem) {
  .intro,
  .timeline__row,
  .skills__row {
    grid-template-columns: 1fr;
  }

  .intro__portrait {
    margin-top: 0;
    max-width: 26rem;
  }
}
</style>
