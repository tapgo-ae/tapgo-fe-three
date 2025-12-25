

export const locales = ['en', 'ar'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export function setLocaleCookie(locale: Locale) {
  if (typeof document !== 'undefined') {
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000`; 
  }
}

export function getLocaleCookie(): Locale | null {
  if (typeof document === 'undefined') return null;

  const match = document.cookie.match(/NEXT_LOCALE=([^;]+)/);
  const locale = match?.[1];

  return locale && locales.includes(locale as Locale) ? (locale as Locale) : null;
}
