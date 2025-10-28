import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import '../globals.css';
// import { routing } from '@/i18n/routing';
import { setRequestLocale } from 'next-intl/server';
// import { NextIntlClientProvider } from 'next-intl';

import 'swiper/css';
import 'swiper/css/navigation';

export const metadata: Metadata = {
  title: 'Next Sample',
  description: 'Next Sample',
};

// export function generateStaticParams() {
//   return routing.locales.map((locale) => ({ locale }));
// }

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <html lang={locale}>
      <body>
        <Toaster />
        {/* <NextIntlClientProvider> */}
          {children}
          {/* </NextIntlClientProvider> */}
      </body>
    </html>
  );
}
