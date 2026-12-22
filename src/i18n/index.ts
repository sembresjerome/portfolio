// Remplace i18next : les traductions sont lues au build.
export const languages = ['en', 'fr'] as const;
export const fallbackLng = 'en';
export type Lng = (typeof languages)[number];

const files = import.meta.glob<Record<string, string>>('./*/*.json', {
  eager: true,
  import: 'default',
});

export function useTranslation(lng: string, ns: string) {
  const dict = files[`./${lng}/${ns}.json`] ?? {};
  const fallback = files[`./${fallbackLng}/${ns}.json`] ?? {};
  return { t: (key: string) => dict[key] ?? fallback[key] ?? key };
}

export const seoVariables = {
  en: {
    metaApplicationName: "Jérôme Sembres's Portfolio",
    ogSitename: "Jérôme Sembres's Portfolio",
    ogImageUrl:
      'https://s3.eu-west-3.amazonaws.com/sembresjero.me/og/sembresjero-me-og-image-en.jpg',
    ogImageAlt: "Open Graph Image from the Jérôme Sembres's portfolio website.",
    ogLocales: 'en_GB',
  },
  fr: {
    metaApplicationName: 'Portfolio de Jérôme Sembres',
    ogSitename: 'Portfolio de Jérôme Sembres',
    ogImageUrl:
      'https://s3.eu-west-3.amazonaws.com/sembresjero.me/og/sembresjero-me-og-image-fr.jpg',
    ogImageAlt: 'Image de partage pour les réseaux sociaux du site portfolio de Jérôme Sembres.',
    ogLocales: 'fr_FR',
  },
} as const;

export const S3 = 'https://s3.eu-west-3.amazonaws.com/sembresjero.me';
