/** Setzt Titel und Beschreibung einer Seite einheitlich, inklusive Open-Graph-Angaben. */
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
  });
}
