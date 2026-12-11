<script setup lang="ts">
const { t } = useI18n();
const messages = useMessages();
const points = computed(() => messages<{ title: string; text: string }[]>('home.ai.points'));
</script>

<template>
  <section class="ai theme-dark" aria-labelledby="ai-title">
    <ContourField />
    <div class="container ai__inner">
      <div class="ai__head">
        <h2 id="ai-title" class="ai__title">{{ t('home.ai.title') }}</h2>
        <p class="lead">{{ t('home.ai.lead') }}</p>
      </div>
      <ul role="list" class="ai__points">
        <li v-for="point in points" :key="point.title" class="ai__point">
          <JointLine />
          <h3 class="ai__point-title">{{ point.title }}</h3>
          <p>{{ point.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.ai {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  padding-block: var(--space-2xl);
  background: var(--bg);
}

.ai__inner {
  position: relative;
  display: grid;
  gap: var(--space-xl);
}

.ai__head {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: var(--space-l);
  align-items: end;
}

.ai__title {
  font-size: var(--step-4);
}

.ai__points {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-l);
}

.ai__point {
  display: grid;
  gap: var(--space-s);
  align-content: start;
  color: var(--text-soft);
}

.ai__point-title {
  margin-top: var(--space-s);
  font-size: var(--step-1);
  font-weight: 500;
  letter-spacing: 0;
  color: var(--text);
}

@media (max-width: 60rem) {
  .ai__head,
  .ai__points {
    grid-template-columns: 1fr;
  }
}
</style>
