const ogImage = {
  path: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Pascal Chorus – Software aus der Region, für Ihren Betrieb. Herzogenrath, Region Aachen.',
};

/** Absolute URL einer Seite, immer mit abschließendem Schrägstrich wie bei Netlify und in der Sitemap. */
export function pageUrl(path: string): string {
  return `${siteUrl}${path.endsWith('/') ? path : `${path}/`}`;
}

/**
 * Setzt Titel, Beschreibung, Canonical-Link und Open-Graph-Angaben einer Seite einheitlich.
 * Die Canonical-URL nutzt nur den Pfad, Query-Parameter und Fragmente fallen weg.
 */
export function usePageSeo(titleKey: string, descriptionKey?: string) {
  const { t } = useI18n();
  const route = useRoute();
  const title = t(titleKey);
  const description = descriptionKey ? t(descriptionKey) : undefined;
  const canonical = computed(() => pageUrl(route.path));

  useHead({
    link: [{ rel: 'canonical', href: canonical }],
  });

  useSeoMeta({
    title,
    ogTitle: title,
    description,
    ogDescription: description,
    ogUrl: canonical,
    ogType: 'website',
    ogLocale: 'de_DE',
    ogImage: `${siteUrl}${ogImage.path}`,
    ogImageWidth: ogImage.width,
    ogImageHeight: ogImage.height,
    ogImageType: 'image/jpeg',
    ogImageAlt: ogImage.alt,
    twitterCard: 'summary_large_image',
  });
}
