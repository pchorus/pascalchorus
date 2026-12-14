<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
usePageSeo('sentPage.meta.title');
useHead({ meta: [{ name: 'robots', content: 'noindex' }] });
</script>

<template>
  <div class="container page-head sent">
    <h1 class="page-title">{{ t('sentPage.title') }}</h1>
    <p class="lead">{{ t('sentPage.text') }}</p>
    <QuietLink :to="localePath('/')">{{ t('sentPage.back') }}</QuietLink>
  </div>
</template>

<style scoped>
.sent {
  min-height: 60vh;
  align-content: center;
  justify-items: start;
}
</style>
