const ogImage = {
  path: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Pascal Chorus – Software aus der Region, für Ihren Betrieb. Herzogenrath, Region Aachen.',
};

/** Absolute URL ohne abschließenden Schrägstrich (außer für die Startseite), passend zur Sitemap. */
function absoluteUrl(path: string): string {
  const normalized = path.length > 1 ? path.replace(/\/+$/, '') : path;
  return `${siteUrl}${normalized}`;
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
  const canonical = computed(() => absoluteUrl(route.path));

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
    ogImage: absoluteUrl(ogImage.path),
    ogImageWidth: ogImage.width,
    ogImageHeight: ogImage.height,
    ogImageType: 'image/jpeg',
    ogImageAlt: ogImage.alt,
    twitterCard: 'summary_large_image',
  });
}
