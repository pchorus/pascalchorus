const ogImage = {
  url: 'https://pascalchorus.de/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Pascal Chorus – Software aus der Region, für Ihren Betrieb. Herzogenrath, Region Aachen.',
};

/** Setzt Titel und Beschreibung einer Seite einheitlich, inklusive Open-Graph-Angaben und Vorschaubild. */
export function usePageSeo(titleKey: string, descriptionKey?: string) {
  const { t } = useI18n();
  const title = t(titleKey);
  const description = descriptionKey ? t(descriptionKey) : undefined;
  useSeoMeta({
    title,
    ogTitle: title,
    description,
    ogDescription: description,
    ogType: 'website',
    ogLocale: 'de_DE',
    ogImage: ogImage.url,
    ogImageWidth: ogImage.width,
    ogImageHeight: ogImage.height,
    ogImageType: 'image/jpeg',
    ogImageAlt: ogImage.alt,
    twitterCard: 'summary_large_image',
  });
}
