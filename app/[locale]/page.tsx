'use client';
import {useEffect, useState} from 'react';
import {useFormatter, useTranslations} from 'next-intl';

export default function Home() {
  const s = useTranslations('search');
  const h = useTranslations('hotel');
  const b = useTranslations('summary');
  const format = useFormatter();
  const [nights, setNights] = useState(2);
  const [date, setDate] = useState('2027-03-05');
  const [price, setPrice] = useState(12500);
  const [stale, setStale] = useState(false);
  const [city, setCity] = useState('Goa');
  const money = (n: number) => format.number(n, {style: 'currency', currency: 'INR', maximumFractionDigits: 0});

  useEffect(() => {
    fetch('/api/price', {cache: 'no-store'})
      .then(r => { setStale(r.headers.has('x-from-cache')); return r.json(); })
      .then(d => setPrice(d.price))
      .catch(() => setStale(true));
  }, []);

  return (
    <div className="grid">
      <form onSubmit={e => {
        e.preventDefault();
        setCity(String(new FormData(e.currentTarget).get('city')).trim());
      }}>
        <h2>{s('title')}</h2>
        <label>{s('city')}<input name="city" defaultValue="Goa" /></label>
        <label>{s('date')}<input type="date" value={date} onChange={e => setDate(e.target.value)} /></label>
        <label>{s('nights')}<input type="number" min={1} max={30} value={nights}
          onChange={e => setNights(Math.max(1, Number(e.target.value)))} /></label>
        <button>{s('submit')}</button>
      </form>
      {['goa', 'गोवा'].includes(city.toLowerCase()) ? (
        <article>
        <h2>{h('name')}</h2>
        <p>{h('perNight', {price: money(price)})}</p>
        <p>{h('nightsCount', {count: nights})}</p>
        <button>{h('book')}</button>
      </article>
      ) : (
        <article><p role="status">{s('none')}</p></article>
      )}
      <section>
        <h2>{b('title')}</h2>
        {date && <p>{b('checkin', {date: format.dateTime(new Date(date), {dateStyle: 'long'})})}</p>}
        <p>{b('stay', {count: nights})}</p>
        <p><strong>{b('total', {price: money(price * nights)})}</strong></p>
        <small role="status">{stale ? b('unavailable') : b('live')}</small>
      </section>
    </div>
  );
}
