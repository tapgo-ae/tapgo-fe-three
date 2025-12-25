'use client';

import { useTransition } from 'react';
import { useLocale } from 'next-intl';

export function LocaleSwitcher() {
  const [isPending, startTransition] = useTransition();
  const currentLocale = useLocale();

  const handleLocaleChange = (newLocale: string) => {
    startTransition(() => {
      
      document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000`; 

      window.location.reload();
    });
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => handleLocaleChange('en')}
        disabled={isPending || currentLocale === 'en'}
        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
          currentLocale === 'en'
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        } disabled:opacity-50`}
      >
        English
      </button>
      <button
        onClick={() => handleLocaleChange('ar')}
        disabled={isPending || currentLocale === 'ar'}
        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
          currentLocale === 'ar'
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        } disabled:opacity-50`}
      >
        العربية
      </button>
    </div>
  );
}
