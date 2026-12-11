import { describe, expect, it } from 'vitest';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import CaseStudy from '~/components/CaseStudy.vue';

const props = {
  title: 'Projekt',
  summary: 'Kurzbeschreibung',
  task: 'Die Aufgabe',
  solution: 'Die Lösung',
  role: 'Die Rolle',
  meta: ['Kunde', '2024'],
};

describe('CaseStudy', () => {
  it('zeigt Aufgabe, Lösung und Rolle', async () => {
    const wrapper = await mountSuspended(CaseStudy, { props });
    const terms = wrapper.findAll('dt').map((node) => node.text());
    expect(terms).toEqual(['Aufgabe', 'Lösung', 'Meine Rolle']);
    expect(wrapper.text()).toContain('Die Lösung');
  });

  it('nutzt h2 für das hervorgehobene Projekt, sonst h3', async () => {
    const featured = await mountSuspended(CaseStudy, { props: { ...props, featured: true } });
    expect(featured.find('h2').exists()).toBe(true);
    const regular = await mountSuspended(CaseStudy, { props });
    expect(regular.find('h3').exists()).toBe(true);
  });

  it('zeigt einen externen Link nur, wenn eine Adresse angegeben ist', async () => {
    const without = await mountSuspended(CaseStudy, { props });
    expect(without.find('a').exists()).toBe(false);
    const withLink = await mountSuspended(CaseStudy, { props: { ...props, href: 'https://example.com' } });
    const link = withLink.get('a');
    expect(link.attributes('href')).toBe('https://example.com');
    expect(link.attributes('rel')).toBe('noopener');
  });
});
