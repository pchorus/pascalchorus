import { describe, expect, it } from 'vitest';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import ProcessSteps from '~/components/ProcessSteps.vue';

describe('ProcessSteps', () => {
  it('zeigt die vier Schritte in der richtigen Reihenfolge', async () => {
    const wrapper = await mountSuspended(ProcessSteps);
    const names = wrapper.findAll('.step__name').map((node) => node.text());
    expect(names).toEqual(['Analyse', 'Vorschlag', 'Umsetzung', 'Betrieb']);
    expect(wrapper.findAll('.step__marker').map((node) => node.text())).toEqual(['1', '2', '3', '4']);
  });
});
