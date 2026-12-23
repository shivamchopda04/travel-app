# Many Languages, Many Brands, One App

Run (Node 20+): `npm install`, then `npm run dev`.
Test PWA/offline: `npm run build && npm start`, open /en, then DevTools > Network > Offline.

| Content | Strategy | Offline |
|---|---|---|
| Static JS, CSS, icons | Cache first | Yes |
| Itinerary (/en, /hi) | Network first, precached | Yes |
| Live price | Network first | Last price, labelled |

Partner theme: open `/en?partner=acme`.

## Test before pushing
- [ ] Hindi text and plurals (1 night, 2 nights)
- [ ] Switcher keeps the page; cookie is remembered
- [ ] System / Light / Dark, no flash on reload
- [ ] 360px width
- [ ] Offline itinerary

## Check-in answers
1. Glued strings fix the word order and break plurals.
2. 05/03/2026 is 5 March in India and 3 May in the US.
3. Each language gets a shareable, indexable link.
4. Tokens change the brand in one place without editing components.

Stretch goals (Arabic RTL, pseudo-language, install prompt) are not included.
