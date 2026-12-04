# Evolio Tracking Paket: mblaw.rs

Implementacija standardnog Evolio tracking paketa (v1.3), decembar 2026.

## Izveštaj iz koraka 0 (stanje pre izmena)

| Deo | Šta je postojalo | Odluka | Zašto |
|---|---|---|---|
| Baner / alat za kolačiće | Ništa | DOPUNI | Novi Evolio baner (sr/en/ru), jer GA4 traži pristanak. |
| GA4 / GTM | Ništa (nema gtag, GTM, dataLayer, next/script) | DOPUNI | Jedna instalacija G-36GHE8KWGH. |
| Google Ads, Meta Pixel, Clarity | Ništa | null | Clarity se namerno ne uvodi (advokatska kancelarija). |
| Analitički događaji | Ništa | DOPUNI | Globalni listener na postojeće tel/mailto/Viber/WhatsApp/Telegram/mape linkove. |
| Kontakt forma (`/api/kontakt`, Resend) | Honeypot, ručna validacija, bez rate limita | DOPUNI | Attribution, formType, email pristanak, rate limit, Evolio, alert. Dizajn isti. |
| Politika privatnosti (sr/en/ru) | Postoji | DOPUNI | Dopunjena; zamenjena samo rečenica "Sajt ne postavlja ... analitičke kolačiće". |
| Politika kolačića | Ne postoji kao stranica | DOPUNI | Na zahtev: sve u sekciji `/politika-privatnosti#kolacici`, sa tabelom. |
| Uslovi korišćenja | Postoje | ZADRŽI | Paket ih ne dotiče. |
| sitemap.xml, robots.txt | Postoje, ispravni | ZADRŽI | Nova ruta nije dodata. |
| Newsletter | Ne postoji | - | - |
| PIB / matični broj | Nisu na sajtu | - | Na zahtev se ne dodaju. |

## Konfiguracija

Jedino mesto koje se menja po sajtu: `src/tracking/tracking.config.ts`

- `brandSlug`: `mblaw`
- `ga4MeasurementId`: `G-36GHE8KWGH`
- `gtmId`, `googleAdsId`, `googleAdsConversionLabels`, `metaPixelId`, `clarityProjectId`: `null`
- `consentProvider`: `evolio`
- `formTypes`: `kontakt` (bez izabrane oblasti) i `kontakt:<slug>` za 7 celina:
  `korporativno-pravo`, `krivicno-i-prekrsajno-pravo`, `gradjansko-pravo`, `nepokretnosti`,
  `prava-stranaca`, `poresko-i-carinsko-pravo`, `ostale-oblasti-rada`
- `marketingChannels`: `["email"]`

### Env (Vercel, server-only, nikad `NEXT_PUBLIC_`)

| Promenljiva | Čemu služi |
|---|---|
| `EVOLIO_INGEST_URL` | URL za prijem upita. Bez nje se Evolio preskače. |
| `EVOLIO_SITE_KEY` | Šalje se kao header `x-evolio-site-key`. |
| `ALERT_EMAIL` | Prima upozorenja o greškama (najviše 1 na 15 min po instanci). |
| `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO` | Postojeće, za obaveštenje mejlom. Alert ide istim Resend nalogom. |

Tracking radi samo kad je `VERCEL_ENV === "production"`. Stranice su statičke, pa se vrednost
čita u vreme build-a: produkcija mora da se gradi sa `vercel build --prod` (ili na Vercel-u).

## Kako radi

- **Consent Mode v2**: `TrackingHead` je prvi element u `<body>`, postavlja `consent default` (sve denied
  osim functionality/security) i odmah primenjuje sačuvan izbor iz `evolio_consent`.
- **GA4 se učitava tek posle pristanka za analitiku** (`next/script`). Bez pristanka nema poziva ka
  Google-u ni `_ga` kolačića. To je strože od "advanced" moda i svesno je izabrano za advokatsku kancelariju.
- **Baner**: "Prihvati sve", "Odbij", "Podešavanja" su istog stila. Kategorije: neophodni, analitički,
  marketinški (marketinški trenutno ništa ne uključuju). Kolačić `evolio_consent` (JSON, `v`, `date`), 12 meseci.
  Izbor se menja preko "Podešavanja kolačića" u futeru. Povlačenje briše `_ga*`, `evolio_ft`, `evolio_lt`.
  Promena alata ili kategorija: povećaj `CONSENT_VERSION` u `src/tracking/consent.ts` i svi biraju ponovo.
- **Događaji** (`src/tracking/track.ts`), svi sa `page_path`, samo uz pristanak:
  `generate_lead` (form_type), `click_phone`, `click_email`, `click_whatsapp`, `click_viber`,
  `click_directions`, `click_cta` (cta_name). Telegram se meri kao `click_cta` / `telegram`.
  CTA oznake: `data-track-cta` = `hero_kontakt`, `hero_oblasti_rada`, `kontakt_cta`, `telegram`.
- **Izvor posete** (`src/tracking/attribution.ts`): touch sa ključevima `channel, source, medium, campaign,
  term, content, gclid, fbclid, referrer, landingPage, timestamp`. Uz pristanak: `evolio_ft` (prvi put) i
  `evolio_lt`, 90 dana. Bez pristanka: samo `currentVisit` u memoriji. Reload ili unutrašnji link ne
  menjaju `evolio_lt`. `landingPage` i `pageUrl` su bez query stringa.
- **Forma**: šalje `areaSlug`, email pristanak (podrazumevano nečekiran), tačan tekst pristanka,
  `getAttribution()` i `pageUrl`. Ruta `/api/kontakt` radi rate limit (5 upita / 10 min po IP-ju, u memoriji
  instance), šalje mejl i Evolio paralelno (timeout 5s, telo do 32 KB). Ako prođe bar jedno, odgovor je ok.
  Ako ne prođe ništa, forma prikazuje "Slanje nije uspelo. Pozovite nas na 065 389 4111...".
  Van produkcije: nema Evolia, a naslov mejla počinje sa `[TEST]`.
  Tekst poruke ide u mejl i u Evolio (`message`), nikad u analitiku.

## UTM linkovi

| Gde | Link |
|---|---|
| Google Business Profile (sajt) | `https://mblaw.rs/sr?utm_source=google&utm_medium=gbp&utm_campaign=profil` |
| GBP, dugme za zakazivanje | `https://mblaw.rs/sr/kontakt?utm_source=google&utm_medium=gbp&utm_campaign=zakazivanje` |
| LinkedIn profil | `https://mblaw.rs/sr?utm_source=linkedin&utm_medium=social&utm_campaign=profil` |
| Instagram bio | `https://mblaw.rs/sr?utm_source=instagram&utm_medium=social&utm_campaign=bio` |
| Email potpis | `https://mblaw.rs/sr?utm_source=email&utm_medium=signature&utm_campaign=potpis` |
| Imenik / portal | `https://mblaw.rs/sr?utm_source=<naziv-portala>&utm_medium=referral&utm_campaign=listing` |

## Kako se proverava

1. **Bez pristanka** (inkognito, produkcija): DevTools > Application > Cookies: nema `_ga`, `_gcl`, `_fbp`,
   `evolio_ft`, `evolio_lt`. U Network nema zahteva ka `googletagmanager.com`.
2. **Posle "Prihvati sve"**: učitava se jedan `gtag/js?id=G-36GHE8KWGH`, nastaju `_ga`, `_ga_36GHE8KWGH`,
   `evolio_ft`, `evolio_lt`. Klik na telefon ili Viber se vidi u GA4 > Admin > DebugView
   (uz Google Tag Assistant ili `?debug_mode=1` preko ekstenzije).
3. **Podešavanja kolačića** u futeru > "Odbij": `_ga*` i `evolio_*` nestaju, ostaje `evolio_consent`.
4. **Forma**: pošalji test upit sa `?utm_source=google&utm_medium=gbp&utm_campaign=profil`. U Evoliu treba da
   se pojavi upis sa `formType` i `attribution.currentVisit.medium = "gbp"`.
5. **Preview / lokalno**: nema GA4 taga, nema Evolio zahteva, mejl stiže sa `[TEST]`.
6. **Evolio ne radi**: forma i dalje uspeva ako je mejl poslat, a na `ALERT_EMAIL` stiže upozorenje.

## Ručni koraci u GA4

- Admin > Data retention: postavi **14 meseci** (politika kaže "najviše 14 meseci").
- Admin > Data collection: Google signals ostavi **isključen**.
- Označi `generate_lead` kao Key event.
- Admin > Data filters: interni saobraćaj po potrebi.

## Otvoreno

- Pravne dopune imaju komentar `TODO: pregled advokata` u kodu (`src/dictionaries/legal/*.ts`); na stranici ga nema.
- `npm run lint` prijavljuje 2 greške koje su postojale i pre paketa (`MbLawInsights.tsx`, `MbLawPracticeAreasMenu.tsx`).
