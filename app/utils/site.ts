/** Öffentliche Adresse der Seite, Grundlage für Canonical-, Open-Graph- und Bild-URLs. */
export const siteUrl = 'https://pascalchorus.de';

export const contact = {
  name: 'Pascal Chorus',
  email: 'hey@pascalchorus.de',
  phone: '+49 2407 5569408',
  phoneHref: 'tel:+4924075569408',
  street: 'Dr.-Norbert-Stassart-Straße 24',
  city: '52134 Herzogenrath',
  vatId: 'DE435492380',
} as const;

export const socialLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/pascal-chorus-6303071a2' },
  { name: 'Xing', href: 'https://www.xing.com/profile/Pascal_Chorus' },
  { name: 'GitHub', href: 'https://github.com/pchorus' },
  { name: 'X', href: 'https://x.com/pascalchorus' },
] as const;

export const serviceKeys = ['develop', 'advise', 'support'] as const;
export type ServiceKey = (typeof serviceKeys)[number];

/** Sprungmarken (URL-Fragmente) der Leistungen, auf Start- und Leistungsseite identisch. */
export const serviceAnchors: Record<ServiceKey, string> = {
  develop: 'entwickeln',
  advise: 'beraten',
  support: 'begleiten',
};

export const projectLinks = {
  formelfritz: 'https://formelfritz.com',
  andaction: 'https://andaction.dev',
  yoga: 'https://mirkasyogahaeuschen.de',
  loosen: 'https://loosen.ac',
} as const;
