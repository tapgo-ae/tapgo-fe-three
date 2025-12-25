import { getRequestConfig } from 'next-intl/server';
import { cookies, headers } from 'next/headers';

export const locales = ['en', 'ar'] as const;
export const defaultLocale = 'en';

export default getRequestConfig(async () => {
  
  const cookieStore = await cookies();
  const headersList = await headers();

  let locale: string | undefined = cookieStore.get('NEXT_LOCALE')?.value;

  if (!locale) {
    const acceptLanguage = headersList.get('Accept-Language');
    if (acceptLanguage) {
      const preferred = acceptLanguage.split(',')[0].split('-')[0];
      locale = (locales as readonly string[]).includes(preferred) ? preferred : defaultLocale;
    } else {
      locale = defaultLocale;
    }
  }

  if (!(locales as readonly string[]).includes(locale)) {
    locale = defaultLocale;
  }

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
