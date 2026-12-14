import { describe, expect, it } from 'vitest';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import ContactForm from '~/components/ContactForm.vue';

describe('ContactForm', () => {
  it('rendert das Netlify-Formular mit Honeypot und Formularnamen', async () => {
    const wrapper = await mountSuspended(ContactForm);
    const form = wrapper.get('form');
    expect(form.attributes('data-netlify')).toBe('true');
    expect(form.attributes('action')).toBe('/nachricht-gesendet/');
    expect(wrapper.get('input[name="form-name"]').attributes('value')).toBe('kontakt');
    expect(wrapper.find('input[name="bot-field"]').exists()).toBe(true);
  });

  it('verhindert das Absenden und zeigt Fehler bei leeren Pflichtfeldern', async () => {
    const wrapper = await mountSuspended(ContactForm);
    await wrapper.get('form').trigger('submit');
    const errors = wrapper.findAll('.field__error').map((node) => node.text());
    expect(errors).toHaveLength(3);
    expect(wrapper.get('#contact-email').attributes('aria-invalid')).toBe('true');
    expect(wrapper.get('#contact-email').attributes('aria-describedby')).toBe('contact-email-error');
  });

  it('lehnt eine ungültige E-Mail-Adresse ab und akzeptiert gültige Eingaben', async () => {
    const wrapper = await mountSuspended(ContactForm);
    await wrapper.get('#contact-name').setValue('Erika Muster');
    await wrapper.get('#contact-email').setValue('keine-adresse');
    await wrapper.get('#contact-message').setValue('Wir brauchen eine Webanwendung.');
    expect(wrapper.vm.validate()).toBe(false);
    await wrapper.vm.$nextTick();
    expect(wrapper.find('#contact-email-error').exists()).toBe(true);

    await wrapper.get('#contact-email').setValue('erika@example.com');
    expect(wrapper.vm.validate()).toBe(true);
    await wrapper.vm.$nextTick();
    expect(wrapper.findAll('.field__error')).toHaveLength(0);
  });

  it('entfernt einen Fehler, sobald das Feld bearbeitet wird', async () => {
    const wrapper = await mountSuspended(ContactForm);
    await wrapper.get('form').trigger('submit');
    expect(wrapper.find('#contact-name-error').exists()).toBe(true);
    await wrapper.get('#contact-name').setValue('E');
    expect(wrapper.find('#contact-name-error').exists()).toBe(false);
  });
});
