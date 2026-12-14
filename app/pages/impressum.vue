<script setup lang="ts">
const { t } = useI18n();
usePageSeo('imprintPage.meta.title');
</script>

<template>
  <div class="container">
    <header class="page-head">
      <h1 class="page-title">{{ t('imprintPage.title') }}</h1>
    </header>
    <div class="prose legal">
      <p>Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)</p>

      <h2>Anbieter</h2>
      <p>
        {{ contact.name }}<br />
        Software-Entwicklung und -Vertrieb<br />
        {{ contact.street }}<br />
        {{ contact.city }}
      </p>

      <h2>Kontakt</h2>
      <p>
        Telefon: <a :href="contact.phoneHref">{{ contact.phone }}</a><br />
        E-Mail: <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
      </p>

      <h2>Registereintrag</h2>
      <p>Nicht im Handelsregister eingetragen.</p>

      <h2>Umsatzsteuer-ID</h2>
      <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: {{ contact.vatId }}</p>

      <h2>Verantwortlich für den Inhalt</h2>
      <p>{{ contact.name }}, Anschrift wie oben.</p>
    </div>
  </div>
</template>

<style scoped>
.legal {
  padding-bottom: var(--space-2xl);
}
</style>
