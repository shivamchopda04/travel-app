import {use} from 'react';
import {useFormatter, useTranslations} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';

export default function Itinerary({params}: {params: Promise<{locale: string}>}) {
  setRequestLocale(use(params).locale);
  const t = useTranslations('trip');
  const format = useFormatter();
  return (
    <section>
      <h1>{t('title')}</h1>
      <h2>{t('day', {date: format.dateTime(new Date('2027-03-05'), {dateStyle: 'long'})})}</h2>
      <p>{t('plan')}</p>
      <small>{t('offline')}</small>
    </section>
  );
}
