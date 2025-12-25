'use client';

import { useTranslations, useLocale } from 'next-intl';
import { locales, localeNames, type Locale } from '@/i18n/config';
import { useState, useRef, useEffect, useTransition } from 'react';

export function MiniFooter() {
  const t = useTranslations('footer');
  const currentLocale = useLocale() as Locale;
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageChange = (locale: Locale) => {
    startTransition(() => {
      
      document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000`; 

      window.location.reload();
    });
    setIsDropdownOpen(false);
  };

  return (
    <div className="bg-gray-100 border-t border-gray-200 py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-2">
          {}
          <p className="text-xs text-gray-600 text-center">
            {t('byUsing')}{' '}
            <a
              href="/terms"
              className="text-blue-600 hover:text-blue-700 underline font-medium"
            >
              {t('termsAndConditions')}
            </a>
          </p>

          {}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              disabled={isPending}
              className="flex items-center justify-center w-8 h-8 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
              title={localeNames[currentLocale]}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
                />
              </svg>
            </button>

            {}
            {isDropdownOpen && (
              <div className="absolute bottom-full mb-2 right-0 w-40 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden z-50">
                {locales.map((locale) => (
                  <button
                    key={locale}
                    onClick={() => handleLanguageChange(locale)}
                    disabled={isPending || locale === currentLocale}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors disabled:opacity-50 ${
                      locale === currentLocale
                        ? 'bg-blue-50 text-blue-700 font-medium'
                        : 'text-gray-700'
                    }`}
                  >
                    {localeNames[locale]}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
