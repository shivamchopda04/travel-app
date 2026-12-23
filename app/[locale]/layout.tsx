import type {ReactNode} from 'react';
import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from '../../i18n/routing';
import Header from '../../components/Header';
import '../globals.css';

export const metadata = {title: 'ACET Travels', manifest: '/manifest.webmanifest'};
export const viewport = {width: 'device-width', initialScale: 1, themeColor: '#0284c7'};
export const generateStaticParams = () => routing.locales.map(locale => ({locale}));

// Runs before first paint, so the wrong theme never flashes
const themeScript = `
window.applyTheme = function () {
  var c = localStorage.getItem('theme') || 'system';
  var dark = c === 'dark' || (c === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  var p = new URLSearchParams(location.search).get('partner') || sessionStorage.getItem('partner');
  if (p) { sessionStorage.setItem('partner', p); document.documentElement.dataset.partner = p; }
};
applyTheme();
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
`;

export default async function Layout({children, params}: {children: ReactNode; params: Promise<{locale: string}>}) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return (
    <html lang={locale} dir="ltr" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{__html: themeScript}} /></head>
      <body>
        <NextIntlClientProvider><Header /><main>{children}</main></NextIntlClientProvider>
      </body>
    </html>
  );
}
