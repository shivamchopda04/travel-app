'use client';
import {useEffect, useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link, usePathname, useRouter} from '../i18n/navigation';

export default function Header() {
  const t = useTranslations('header');
  const locale = useLocale();
  const path = usePathname();
  const router = useRouter();
  const [theme, setTheme] = useState('system');

  useEffect(() => {
    setTheme(localStorage.getItem('theme') ?? 'system');
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production')
      navigator.serviceWorker.register('/sw.js');
  }, []);

  function changeTheme(value: string) {
    setTheme(value);
    localStorage.setItem('theme', value);
    (window as any).applyTheme();
  }

  return (
    <header>
      <strong>{t('brand')}</strong>
      <nav><Link href="/">{t('home')}</Link><Link href="/itinerary">{t('trip')}</Link></nav>
      <label>{t('language')}
        <select value={locale} onChange={e => router.replace(path + location.search, {locale: e.target.value})}>
          <option value="en">English</option><option value="hi">हिन्दी</option>
        </select>
      </label>
      <label>{t('theme')}
        <select value={theme} onChange={e => changeTheme(e.target.value)}>
          {['system', 'light', 'dark'].map(v => <option key={v} value={v}>{t(v)}</option>)}
        </select>
      </label>
    </header>
  );
}
