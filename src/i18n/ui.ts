// ---------------------------------------------------------------------------
// Central translation table for UI strings (navigation, buttons, footer).
// All three languages sit side by side so nothing drifts out of sync.
// Page *content* lives in src/content/ as Markdown — this file is only for
// the shared chrome (menu, footer, labels).
// ---------------------------------------------------------------------------

export const languages = {
  ar: 'العربية',
  fr: 'Français',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'ar';

// Text direction per language
export const dir: Record<Lang, 'rtl' | 'ltr'> = {
  ar: 'rtl',
  fr: 'ltr',
  en: 'ltr',
};

// Navigation + UI labels.
// The `key` is stable (used in code); the values are what users see.
export const ui = {
  ar: {
    'site.name': 'السفينة',
    'site.tagline': 'لارش سوريا',
    'nav.home': 'الرئيسية',
    'nav.community': 'الجماعة',
    'nav.foyer': 'البيت',
    'nav.workshops': 'الورشات',
    'nav.awakening': 'التنمية الفكرية',
    'nav.recycling': 'ورشة تدوير الورق',
    'nav.products': 'المنتجات',
    'nav.family': 'دعم العائلات',
    'nav.spiritual': 'الحياة الروحية',
    'nav.album': 'ألبوم الصور',
    'nav.blog': 'الأخبار',
    'nav.residents': 'المقيمون',
    'nav.contact': 'اتصل بنا',
    'footer.follow': 'تابعونا',
    'footer.rights': 'جميع الحقوق محفوظة',
    'a11y.skip': 'تخطّ إلى المحتوى',
    'a11y.menu': 'القائمة',
  },
  fr: {
    'site.name': 'Al Safina',
    'site.tagline': "L'Arche Syrie",
    'nav.home': 'Accueil',
    'nav.community': 'La Communauté',
    'nav.foyer': 'Le Foyer',
    'nav.workshops': 'Les Ateliers',
    'nav.awakening': "Atelier d'Éveil",
    'nav.recycling': 'Atelier de Recyclage',
    'nav.products': 'Produits',
    'nav.family': 'Soutien aux Familles',
    'nav.spiritual': 'Vie Spirituelle',
    'nav.album': 'Album Photos',
    'nav.blog': 'Actualités',
    'nav.residents': 'Les Résidents',
    'nav.contact': 'Contact',
    'footer.follow': 'Suivez-nous',
    'footer.rights': 'Tous droits réservés',
    'a11y.skip': 'Aller au contenu',
    'a11y.menu': 'Menu',
  },
  en: {
    'site.name': 'Al Safina',
    'site.tagline': "L'Arche Syria",
    'nav.home': 'Home',
    'nav.community': 'The Community',
    'nav.foyer': 'The Foyer',
    'nav.workshops': 'Workshops',
    'nav.awakening': 'Awakening Workshop',
    'nav.recycling': 'Paper Recycling',
    'nav.products': 'Products',
    'nav.family': 'Family Support',
    'nav.spiritual': 'Spiritual Life',
    'nav.album': 'Photo Album',
    'nav.blog': 'News',
    'nav.residents': 'Residents',
    'nav.contact': 'Contact Us',
    'footer.follow': 'Follow us',
    'footer.rights': 'All rights reserved',
    'a11y.skip': 'Skip to content',
    'a11y.menu': 'Menu',
  },
} as const;

// Helper: get a translator function bound to a language.
export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)['ar']): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

// The ordered list of nav items. Each maps a ui-key to a per-language path.
// Paths are built relative to the locale root by the Nav component.
export const navItems: { key: keyof (typeof ui)['ar']; slug: string }[] = [
  { key: 'nav.community', slug: 'community' },
  { key: 'nav.foyer', slug: 'foyer' },
  { key: 'nav.workshops', slug: 'workshops' },
  { key: 'nav.products', slug: 'products' },
  { key: 'nav.family', slug: 'family-support' },
  { key: 'nav.spiritual', slug: 'spiritual-life' },
  { key: 'nav.album', slug: 'photo-album' },
  { key: 'nav.blog', slug: 'news' },
  { key: 'nav.contact', slug: 'contact' },
];
