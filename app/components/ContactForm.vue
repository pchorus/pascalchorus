<script setup lang="ts">
/**
 * Kontaktformular über Netlify Forms. Netlify erkennt das Formular im vorgerenderten HTML
 * (data-netlify) und leitet nach dem Absenden auf die Bestätigungsseite (action) weiter.
 * Die Validierung läuft im Browser; ohne JavaScript sendet das Formular normal ab.
 */
const { t } = useI18n();
const localePath = useLocalePath();

type Field = 'name' | 'email' | 'message';
const values = reactive({ name: '', company: '', email: '', message: '' });
const errors = reactive<Record<Field, string>>({ name: '', email: '', message: '' });
const sending = ref(false);
const form = ref<HTMLFormElement | null>(null);

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(): boolean {
  errors.name = values.name.trim() ? '' : t('contactPage.form.errors.name');
  errors.email = emailPattern.test(values.email.trim()) ? '' : t('contactPage.form.errors.email');
  errors.message = values.message.trim() ? '' : t('contactPage.form.errors.message');
  return !errors.name && !errors.email && !errors.message;
}

function clearError(field: Field) {
  if (errors[field]) errors[field] = '';
}

function onSubmit(event: Event) {
  if (!validate()) {
    event.preventDefault();
    const firstInvalid = (['name', 'email', 'message'] as Field[]).find((field) => errors[field]);
    form.value?.querySelector<HTMLElement>(`#contact-${firstInvalid}`)?.focus();
    return;
  }
  sending.value = true;
}

defineExpose({ validate, errors, values });
</script>

<template>
  <form
    ref="form"
    class="form"
    name="kontakt"
    method="POST"
    :action="`${localePath('/nachricht-gesendet')}/`"
    data-netlify="true"
    netlify-honeypot="bot-field"
    novalidate
    @submit="onSubmit"
  >
    <input type="hidden" name="form-name" value="kontakt" />
    <p class="visually-hidden" aria-hidden="true">
      <label>Nicht ausfüllen: <input name="bot-field" tabindex="-1" autocomplete="off" /></label>
    </p>

    <div class="field">
      <label for="contact-name" class="field__label">{{ t('contactPage.form.name') }}</label>
      <input
        id="contact-name"
        v-model="values.name"
        name="name"
        type="text"
        autocomplete="name"
        class="field__input"
        :aria-invalid="!!errors.name"
        :aria-describedby="errors.name ? 'contact-name-error' : undefined"
        @input="clearError('name')"
      />
      <p v-if="errors.name" id="contact-name-error" class="field__error">{{ errors.name }}</p>
    </div>

    <div class="field">
      <label for="contact-company" class="field__label">{{ t('contactPage.form.company') }}</label>
      <input
        id="contact-company"
        v-model="values.company"
        name="company"
        type="text"
        autocomplete="organization"
        class="field__input"
      />
    </div>

    <div class="field field--wide">
      <label for="contact-email" class="field__label">{{ t('contactPage.form.email') }}</label>
      <input
        id="contact-email"
        v-model="values.email"
        name="email"
        type="email"
        autocomplete="email"
        class="field__input"
        :aria-invalid="!!errors.email"
        :aria-describedby="errors.email ? 'contact-email-error' : undefined"
        @input="clearError('email')"
      />
      <p v-if="errors.email" id="contact-email-error" class="field__error">{{ errors.email }}</p>
    </div>

    <div class="field field--wide">
      <label for="contact-message" class="field__label">{{ t('contactPage.form.message') }}</label>
      <textarea
        id="contact-message"
        v-model="values.message"
        name="message"
        rows="7"
        class="field__input field__input--area"
        :aria-invalid="!!errors.message"
        :aria-describedby="errors.message ? 'contact-message-error' : undefined"
        @input="clearError('message')"
      />
      <p v-if="errors.message" id="contact-message-error" class="field__error">{{ errors.message }}</p>
    </div>

    <p class="form__privacy field--wide">
      {{ t('contactPage.form.privacy') }}
      <NuxtLink :to="localePath('/datenschutz')">{{ t('contactPage.form.privacyLink') }}</NuxtLink>.
    </p>

    <button type="submit" class="form__submit" :disabled="sending">
      <span>{{ sending ? t('contactPage.form.sending') : t('contactPage.form.submit') }}</span>
      <ArrowIcon />
    </button>
  </form>
</template>

<style scoped>
.form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-l) var(--space-m);
}

.field {
  display: grid;
  gap: 0.5rem;
  align-content: start;
}

.field--wide {
  grid-column: 1 / -1;
}

.field__label {
  font-size: var(--step--1);
  font-weight: 500;
  color: var(--text-soft);
}

.field__input {
  width: 100%;
  padding: 0.85rem 1rem;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--bg-raised);
  color: var(--text);
  font: inherit;
  caret-color: var(--accent);
  transition: border-color 200ms ease;
}

.field__input--area {
  resize: vertical;
  min-height: 10rem;
}

.field__input:hover {
  border-color: var(--muted);
}

.field__input:focus {
  outline: none;
  border-color: var(--accent);
}

.field__input:focus-visible {
  outline: none;
  box-shadow: 0 0 0 1px var(--accent);
}

.field__input[aria-invalid='true'] {
  border-color: #a2231b;
}

.field__error {
  color: #a2231b;
  font-size: var(--step--1);
}

.form__privacy {
  color: var(--muted);
  font-size: var(--step--1);
}

.form__submit {
  justify-self: start;
  display: inline-flex;
  align-items: center;
  gap: 0.85rem;
  padding: 1rem 1.75rem;
  border: 0;
  border-radius: 999px;
  background: var(--accent);
  color: var(--on-accent);
  font: inherit;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 250ms var(--ease-out);
}

.form__submit:hover:not(:disabled) {
  background: var(--accent-strong);
}

.form__submit:disabled {
  opacity: 0.6;
  cursor: progress;
}

@media (max-width: 40rem) {
  .form {
    grid-template-columns: 1fr;
  }
}
</style>
