<script setup lang="ts">
/** Die drei Leistungen als Zeilen, durch Fugen getrennt. Jede Zeile ist per Sprungmarke adressierbar. */
const { t } = useI18n();
const messages = useMessages();
const localePath = useLocalePath();

const services = computed(() =>
  serviceKeys.map((key) => ({
    key,
    anchor: serviceAnchors[key],
    name: t(`services.${key}.name`),
    claim: t(`services.${key}.claim`),
    items: messages<string[]>(`services.${key}.items`),
  })),
);
</script>

<template>
  <div class="services">
    <article v-for="service in services" :id="service.anchor" :key="service.key" class="service">
      <JointLine />
      <div class="service__body">
        <h3 class="service__name">{{ service.name }}</h3>
        <p class="service__claim">{{ service.claim }}</p>
        <div class="service__detail">
          <ul role="list" class="service__items">
            <li v-for="item in service.items" :key="item">{{ item }}</li>
          </ul>
          <QuietLink :to="`${localePath('/leistungen')}#${service.anchor}`">
            {{ t('home.services.more', { name: service.name }) }}
          </QuietLink>
        </div>
      </div>
    </article>
  </div>
</template>

<style scoped>
.service__body {
  display: grid;
  grid-template-columns: 4fr 4fr 4fr;
  gap: var(--space-m) var(--space-l);
  padding-block: var(--space-l) var(--space-xl);
  align-items: start;
}

.service__name {
  font-size: var(--step-2);
  font-weight: 700;
}

.service__claim {
  padding-top: 0.5rem;
  font-size: var(--step-2);
  font-weight: 400;
  color: var(--text-soft);
  line-height: 1.2;
  letter-spacing: -0.01em;
  text-wrap: balance;
}

.service__detail {
  display: grid;
  gap: var(--space-m);
  justify-items: start;
  padding-top: 0.35rem;
}

.service__items {
  margin: 0;
  display: grid;
  gap: 0.45rem;
  color: var(--text-soft);
}

.service__items li {
  display: flex;
  gap: 0.75rem;
}

.service__items li::before {
  content: '';
  flex: none;
  width: 0.9rem;
  height: 1px;
  margin-top: 0.85em;
  background: var(--muted);
}

@media (max-width: 60rem) {
  .service__body {
    grid-template-columns: 1fr;
  }

  .service__claim {
    padding-top: 0;
  }
}
</style>
