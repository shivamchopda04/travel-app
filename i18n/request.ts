import {getRequestConfig} from 'next-intl/server';
import {hasLocale} from 'next-intl';
import {routing} from './routing';
import en from '../messages/en.json';

export default getRequestConfig(async ({requestLocale}) => {
  const asked = await requestLocale;
  const locale = hasLocale(routing.locales, asked) ? asked : routing.defaultLocale;
  const own = (await import(`../messages/${locale}.json`)).default;
  // Any missing section or key falls back to English
  const messages = Object.fromEntries(
    Object.entries(en).map(([k, v]) => [k, {...v, ...own[k]}])
  );
  return {locale, messages, timeZone: 'Asia/Kolkata'};
});
