import { describe, expect, it } from 'vitest';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import ServiceOverview from '~/components/ServiceOverview.vue';

describe('ServiceOverview', () => {
  it('zeigt die drei Leistungen mit Sprungmarken', async () => {
    const wrapper = await mountSuspended(ServiceOverview);
    const ids = wrapper.findAll('article').map((article) => article.attributes('id'));
    expect(ids).toEqual(['entwickeln', 'beraten', 'begleiten']);
    expect(wrapper.text()).toContain('Entwickeln');
    expect(wrapper.text()).toContain('KI-Beratung');
  });

  it('verlinkt jede Leistung auf ihren Abschnitt der Leistungsseite', async () => {
    const wrapper = await mountSuspended(ServiceOverview);
    const hrefs = wrapper.findAll('a').map((link) => link.attributes('href'));
    expect(hrefs).toEqual(['/leistungen/#entwickeln', '/leistungen/#beraten', '/leistungen/#begleiten']);
  });

  it('löst Listen aus den Übersetzungen als Text auf', async () => {
    const wrapper = await mountSuspended(ServiceOverview);
    const items = wrapper.findAll('.service__items li').map((item) => item.text());
    expect(items).toContain('Webseiten und Webanwendungen');
    expect(items.every((item) => !item.includes('{'))).toBe(true);
  });
});
