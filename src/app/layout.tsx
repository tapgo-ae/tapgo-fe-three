import './globals.css';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Provider } from '@/components/ui/provider';
import { AppContainer } from '@/components/ui/app-container';
import Script from 'next/script';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getLocale } from 'next-intl/server';
import { localeDirections } from '@/i18n/config';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'TapGo',
  description: 'A modern food delivery application',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const myFatoorahScript = process.env.NEXT_PUBLIC_MYFATOORAH_SCRIPT_URL || 'https://demo.myfatoorah.com/payment/v1/session.js';

  const locale = await getLocale();
  const messages = await getMessages();
  const direction = localeDirections[locale as keyof typeof localeDirections] || 'ltr';

  return (
    <html lang={locale} dir={direction} suppressHydrationWarning>
      <head>
        <Script
          id="myfatoorah-script"
          src={myFatoorahScript}
          strategy="beforeInteractive"
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} tw-antialiased`}>
        <NextIntlClientProvider messages={messages}>
          <Provider>
            <AppContainer>{children}</AppContainer>
          </Provider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
