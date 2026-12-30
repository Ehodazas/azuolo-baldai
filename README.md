# Ąžuolo Baldai V1

Baldų dirbtuvės svetainė: miško žalia, kreminė, Playfair Display ir Manrope. Statinis HTML, CSS ir JavaScript be bibliotekų. Vieša versija: https://ehodazas.github.io/azuolo-baldai/

```
npm install        # pirmą kartą
npm run dev        # http://127.0.0.1:5173
npm run build      # sugeneruoja puslapius į projekto šaknį
npm run gate:final # visos patikros
```

| Kas | Kur keisti |
|---|---|
| Kontaktai, baldai, projektai, kainos, DUK | `src/data.mjs` |
| Stalo kaina | `src/client/stalas.js` (`PRICE`, `WOOD`) |
| Išvaizda | `src/styles.css` |
| Nuotraukos | `src/photos/`, tada `node src/images.mjs` ir `npm run build` |
| Formos siuntimas | `src/config.js` |

Sugeneruotų `*.html`, `js/`, `styles.css` ranka nekeiskite.

**Demonstracinis turinys:** kontaktai ir kainos pavyzdiniai, nuotraukos iliustracinės, projektai – ne atlikti darbai. Forma nieko nesiunčia, kol `src/config.js` tuščias.

**Formos prijungimas:** PHP 7.4+ serveryje nustatykite aplinkos kintamuosius `AB_MAIL_TO`, `AB_MAIL_FROM`, `AB_ALLOWED_ORIGIN`, `src/config.js` įrašykite `formEndpoint: 'api/uzklausa.php'` ir paleiskite build. `api/uzklausa.php` tikrame serveryje dar nebandyta.

**Licencijos:** nuotraukos – Unsplash (numeriai `src/photos/SALTINIAI.txt`); riešutmedžio (Achim Raschka) ir beržo (MatthiasKabel) pavyzdžiai – Wikimedia Commons, CC BY-SA 3.0 (autoriai nurodyti `mediena.html`); ąžuolo ir uosio – Poly Haven, CC0; šriftai – SIL OFL 1.1.

## Testų rezultatai (2026-12-30, šis kompiuteris)
| Patikra | Prieš | Po |
|---|---|---|
| `npm run gate:final` (Chromium kompiuteryje ir telefone, WebKit iPhone režimu) | – | PASS (2026-12-30, `5e664f8`): 627 pavyko, 0 nepavyko, 81 praleistas (skirti kitam įrenginio tipui) |
| Lighthouse telefone, 3 eigų mediana | 71 | pradžia 92, „Apie mus“ 97, projektai 92, medžiagos ir konfigūratorius 100; prieinamumas, gera praktika ir SEO 100 |
| LCP / CLS / TBT | 2,5 s / 0 / 1 200 ms | 2,3 s / 0 / 99 ms |
| axe | 3 pažeidimų rūšys | 0 visuose 24 puslapiuose |
| Pradžios ilgis 1440 / 390 px | 13 988 / 19 685 px | 8 719 / 11 028 px |

Lighthouse matuota vietinėje gamybinėje versijoje. Firefox, tikras telefonas, ekrano skaitytuvas ir PHP siuntimas nepatikrinti.
**Netikrinta:** tikras telefonas ir tikra „Safari“, PHP siuntimas, ekrano skaitytuvas gyvai.
