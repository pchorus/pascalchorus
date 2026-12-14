import { describe, expect, it } from 'vitest';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import AppHeader from '~/components/AppHeader.vue';

describe('AppHeader', () => {
  it('enthält alle Hauptseiten', async () => {
    const wrapper = await mountSuspended(AppHeader);
    const hrefs = wrapper.findAll('nav a').map((link) => link.attributes('href'));
    expect(hrefs).toEqual(['/leistungen/', '/projekte/', '/ueber-mich/', '/kontakt/']);
  });

  it('öffnet und schließt das mobile Menü', async () => {
    const wrapper = await mountSuspended(AppHeader);
    const toggle = wrapper.get('.header__toggle');
    expect(toggle.attributes('aria-expanded')).toBe('false');
    await toggle.trigger('click');
    expect(toggle.attributes('aria-expanded')).toBe('true');
    expect(wrapper.get('#main-nav').classes()).toContain('is-open');
    expect(toggle.text()).toBe('Schließen');
  });
});
