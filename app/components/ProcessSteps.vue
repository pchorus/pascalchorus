<script setup lang="ts">
/** Ablauf in vier Schritten. Die Nummern tragen hier Information: die Reihenfolge. */
const messages = useMessages();
const steps = computed(() => messages<{ name: string; text: string }[]>('process'));
</script>

<template>
  <div class="route">
    <JointLine class="steps__route" />
    <ol role="list" class="steps">
      <li v-for="(step, index) in steps" :key="step.name" class="step">
        <span class="step__marker" aria-hidden="true">{{ index + 1 }}</span>
        <h3 class="step__name">{{ step.name }}</h3>
        <p class="step__text">{{ step.text }}</p>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.route {
  position: relative;
}

.steps {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  position: relative;
}

/* Die Route, auf der die Schritte als Stationen liegen – wie die Wege in der Karte */
.steps__route {
  position: absolute;
  top: calc(1.25rem - 1.5px);
  left: 0;
  right: 0;
  height: 3px;
  border-radius: 2px;
  background: var(--road);
}

.step {
  position: relative;
  display: grid;
  gap: var(--space-s);
  align-content: start;
  padding-right: var(--space-l);
}

.step__marker {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border: 3px solid var(--road);
  border-radius: 50%;
  background: var(--bg);
  color: var(--text);
  font-size: var(--step--1);
  font-weight: 500;
}

.step__name {
  margin-top: var(--space-s);
  font-size: var(--step-2);
}

.step__text {
  color: var(--text-soft);
}

@media (max-width: 60rem) {
  .steps {
    grid-template-columns: 1fr;
    gap: var(--space-l);
  }

  .steps__route {
    top: 0;
    bottom: 0;
    left: calc(1.25rem - 1.5px);
    right: auto;
    width: 3px;
    height: auto;
    transform: none;
  }

  .step {
    grid-template-columns: 2.5rem 1fr;
    column-gap: var(--space-m);
    padding-right: 0;
  }

  .step__name {
    margin-top: 0.2rem;
  }

  .step__text {
    grid-column: 2;
  }
}
</style>
