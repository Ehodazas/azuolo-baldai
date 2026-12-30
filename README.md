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

**Licencijos:** nuotraukos – Unsplash (numeriai `src/photos/SALTINIAI.txt`); medienos pavyzdžiai – Achim Raschka, Wikimedia Commons, CC BY-SA 3.0 (autorius nurodytas `mediena.html`); šriftai – SIL OFL 1.1.
