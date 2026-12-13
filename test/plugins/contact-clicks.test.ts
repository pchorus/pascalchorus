import { describe, expect, it } from 'vitest';
import { contactClickEvent } from '~/plugins/contact-clicks.client';

describe('contactClickEvent', () => {
  it('ordnet E-Mail- und Telefon-Links ihrem Ereignis zu', () => {
    expect(contactClickEvent('mailto:hey@pascalchorus.de')).toBe('E-Mail Klick');
    expect(contactClickEvent('tel:+4924075569408')).toBe('Telefon Klick');
  });

  it('ignoriert alle übrigen Links', () => {
    expect(contactClickEvent('/kontakt')).toBeUndefined();
    expect(contactClickEvent('https://github.com/pchorus')).toBeUndefined();
    expect(contactClickEvent('#entwickeln')).toBeUndefined();
  });
});
