<script setup lang="ts">
const { t } = useI18n();
usePageSeo('contactPage.meta.title', 'contactPage.meta.description');
</script>

<template>
  <div class="container">
    <header class="page-head">
      <h1 class="page-title">{{ t('contactPage.title') }}</h1>
      <p class="lead">{{ t('contactPage.lead') }}</p>
    </header>

    <div class="contact">
      <section aria-labelledby="form-title">
        <h2 id="form-title" class="visually-hidden">{{ t('contactPage.form.title') }}</h2>
        <ContactForm />
      </section>

      <aside class="direct" :aria-label="t('contactPage.direct')">
        <PlaceMark :text="t('contactPage.place')" />
        <dl class="direct__list">
          <div>
            <dt class="caps">{{ t('contactPage.phone') }}</dt>
            <dd>
              <a :href="contact.phoneHref">{{ contact.phone }}</a>
            </dd>
          </div>
          <div>
            <dt class="caps">{{ t('contactPage.email') }}</dt>
            <dd>
              <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
            </dd>
          </div>
          <div>
            <dt class="caps">{{ t('footer.social') }}</dt>
            <dd class="direct__social">
              <a v-for="link in socialLinks" :key="link.name" :href="link.href" target="_blank" rel="noopener me">
                {{ link.name }}
              </a>
            </dd>
          </div>
        </dl>
        <PortraitPicture variant="square" class="direct__photo" :alt="t('aboutPage.portraitAlt')" />
      </aside>
    </div>
  </div>
</template>

<style scoped>
.contact {
  display: grid;
  grid-template-columns: 7fr 4fr;
  gap: var(--space-2xl);
  padding-bottom: var(--space-2xl);
}

.direct {
  display: grid;
  gap: var(--space-xl);
  align-content: start;
}

.direct__list {
  margin: 0;
  display: grid;
  gap: var(--space-m);
}

.direct__list div {
  display: grid;
  gap: 0.4rem;
  padding-top: var(--space-s);
  border-top: 1px solid var(--line);
}

.direct__list dt {
  color: var(--muted);
}

.direct__list dd {
  font-size: var(--step-1);
}

.direct__social {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.25rem;
}

.direct__photo {
  max-width: 16rem;
}

@media (max-width: 60rem) {
  .contact {
    grid-template-columns: 1fr;
    gap: var(--space-xl);
  }
}
</style>
