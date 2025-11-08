import { NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Montserrat, Noto_Sans_Georgian } from "next/font/google";
import { Footer } from '@/components/footer';

const montserrat = Montserrat({ subsets: ["latin"] });
const notoSansGeorgian = Noto_Sans_Georgian({ subsets: ["latin", "georgian"] });

const locales = ['en', 'ka'];

export default async function LocaleLayout({ children, params }) {
  const locale = params.locale;

  if (!locales.includes(locale)) {
    notFound();
  }

  let messages;
  try {
    messages = (await import(`@/content/${locale}.json`)).default;
  } catch (error) {
    console.error('Failed to load messages:', error);
    notFound();
  }

  return (
    <html lang={locale}>
      <body className={`${locale === 'en' && montserrat.className} ${locale === 'ka' && notoSansGeorgian.className}`}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Navbar />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}