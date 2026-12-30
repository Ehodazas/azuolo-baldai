# DESIGN.md – Ąžuolo Baldai V1, kryptingas tobulinimas

> Šaka `v1-tobulinimas`. Vieša versija (`main`, https://ehodazas.github.io/azuolo-baldai/) nekeičiama be patvirtinimo.
> Grįžti: žyma `v1-pries-tobulinima` (452b8f5).
> **Būsena: planas patvirtintas 2026-12-30 (hero A) ir įgyvendintas šakoje. Laukia peržiūros prieš skelbiant.**

## Project passport
- Type: product. Site model: catalogue + service/leads (perkama ne internetu, o per užklausą).
- Design variance V 5/10 – išlaikomas V1 maketas su viena persidengiančia kortele.
- Motion intensity M 4/10 – mažiau nei dabar: grįžtamasis ryšys ir ramus nuotraukų atsiradimas.
- Visual density D 4/10 – trumpesnė pradžia, detalės atskiruose puslapiuose.

## Pradinė būklė (vieša V1, 2026-12-30)
| Rodiklis | Dabar | Tikslas |
|---|---|---|
| Pradžios ilgis 1440 px | 13 988 px, 14 skilčių | ~8 500 px, ne daugiau kaip 10 skilčių |
| Pradžios ilgis 390 px | 19 685 px (~23 ekranai) | ~10 500 px |
| Lighthouse telefone (3 eigų mediana) | 71 (78/69/71), prieinamumas 96 | ≥ 90 ir 100 |
| LCP / CLS / TBT | 2,5 s / 0 / 1,2 s | ≤ 2,5 s / ≤ 0,1 / ≤ 200 ms |
| axe kompiuteryje | kontrastas ×11, pavadinimai ×5, aria ×1 | 0 |
| Per maži paspaudimo plotai (< 44 px) 390 px | 73 | 0 (išskyrus nuorodas tekste) |

Lighthouse kompiuterio režimas neišmatuotas: naršyklė užstrigo dėl mažai laisvos atminties. V2: pradžia 11 244 / 13 813 px. V3: 5 957 / 6 623 px.

## Kas saugoma (V1 charakteris)
Miško žalia #2E5A4C, tamsi #16241d, kreminė #F6F2EA; Playfair Display + Manrope; didelė interjero nuotrauka pradžioje; plaukianti kreminė antraštė; ant nuotraukos užlipanti balta užklausos kortelė; žalias kursyvas antraštėse (pradžioje ir didžiosiose skiltyse); apvalūs mygtukai; tamsi proceso skiltis.

## Skilčių inventorizacija
| V1 skiltis | Sprendimas | Kas daroma ir kodėl |
|---|---|---|
| Viršutinė juosta | Pašalinti | „Nuo 2009 m.“ nepatvirtinta, 3 socialinės nuorodos niekur neveda. Telefonas – į antraštę |
| Antraštė | Patobulinti | Paieška, paskyra ir krepšelis → vienas „Mano projektas“. Išlieka forma ir stilius |
| Pradžia (hero) | Patobulinti | Nuotraukoje stalas baltas, nors žadamas ąžuolas. Nauja nuotrauka, vienas sakinys vietoj 3 nepatvirtintų pažadų; pašalinami 4,9/5 ir slinkties ženklas |
| Sutikimo langas | Pašalinti | Uždengia abu CTA. Svetainė slapukų neturi, žemėlapis įkeliamas tik paspaudus |
| Greita užklausa | Išsaugoti | Stipri V1 detalė. Pažadas „per 1 darbo dieną“ keičiamas neutraliu tekstu |
| Apie mus | Sutrumpinti | „Ne tik gaminame – kuriame namus“ yra šabloninė frazė; 1 240, 17 ir 98 % išgalvoti. Lieka darbo principas ir dirbtuvės nuotrauka |
| Paslaugos (6 kortelės) | Patobulinti | Medį rodančios V3 nuotraukos; kortelė veda į kategoriją, ne į kainas |
| Privalumų juosta | Pašalinti | Garantija, nemokamas matavimas ir fiksuota kaina nepatvirtinti |
| Darbai (8 kortelės) | Perkelti | Pradžioje 3 pavyzdžiai, visi 9 – `projektai.html`. Pavadinimas „Projektų pavyzdžiai“, nes tai ne atlikti darbai |
| Mediena + tekstūros | Sujungti, perkelti | Pradžioje trumpa įžanga; palyginimas ir plokštės – `mediena.html` su tikrų rūšių nuotraukomis (V2, V3) |
| Procesas | Išsaugoti, sutrumpinti | Tamsus fonas lieka. Terminai dienomis nepatvirtinti, juos pakeičia „Ko reikia iš jūsų“ |
| Kainoraštis | Perkelti | `kainos.html` su žyma „Pavyzdinės kainos“; mygtukas „Į krepšelį“ dingsta |
| Skaičiuoklė | Patobulinti | V3 konfigūratorius V1 stiliumi atskirame puslapyje; pradžioje – trumpa versija su ilgiu ir vietų skaičiumi |
| Tiekėjai | Pašalinti | Blum, Hettich ir kitų naudojimas nepatvirtintas |
| Atsiliepimai | Pašalinti | Išgalvoti. Vieta liks paruošta tikriems |
| „Aplankykite dirbtuvę“ | Sujungti | Ta pati žinutė kaip kontaktuose |
| DUK | Sutrumpinti | 5 klausimai be avanso, garantijos ir terminų pažadų |
| Kontaktai ir forma | Patobulinti | V3 logika: privalomas vardas ir vienas kontaktas, „Mano projekto“ santrauka, aiški demonstracinė būsena |
| Šoninis „Susisiekite“, apatinė juosta telefone | Šoninis – pašalinti | CTA jau yra antraštėje; telefone lieka viena juosta |
| Poraštė, `informacija.html` | Sutrumpinti | Karjera, parama, naujienos ir akcijos tuščios; lieka priežiūra, eiga, privatumas |

## Prioritetai
**P1 – pasitikėjimas ir pirmas įspūdis:** nauja pradžia, sutikimo lango ir perteklinių mygtukų pašalinimas, išgalvotų faktų pašalinimas, kontrastas ir paspaudimo plotai.
**P2 – užsakymo kelias:** konfigūratorius, „Mano projektas“, užklausa su kontekstu, pavyzdinės kainos.
**P3 – turinys ir ritmas:** projektų puslapiai, mediena, trumpesnė pradžia, nuotraukos, tekstai.
**P4 – technika:** GSAP pakeičiama CSS (dabar TBT 1,2 s), AVIF nuotraukos, vietiniai šriftai, testai (Playwright, WebKit, axe, Lighthouse), nepriklausomas auditas.

**Neperkeliama:** V3 stumdomas frontas ir bordo spalva, V2 šriftai, produktų paieška, paskyra. Jie arba ardytų V1 charakterį, arba neduotų naudos.

## Research
- Depth: standard – naudojamas V3 giluminis tyrimas (17 konkurentų, 25 Awwwards svetainės, 2026-12-23–25), iš naujo nekartotas. Pilnos lentelės: https://github.com/Ehodazas/azuolo-baldai-v3/blob/main/DESIGN.md
- Papildyta 2026-12-30: gyvas V1, V2 ir V3 palyginimas 1440 ir 390 px; 18 hero nuotraukų kandidatų, 2 išbandyti V1 puslapyje.
- S1 https://taurubaldai.lt – mediena pradžios nuotraukoje matoma iškart (verified).
- S2 https://azuoloerdve.lt – antraštė įvardija prekę: „Ąžuoliniai stalai pagal užsakymą“ (verified).
- S3 https://ejfurniture.lt – skaičiuoklė ir užklausa pagrindiniame meniu; tamsi pradžia su gradientu kaip V1 (verified).
- S4 https://www.woodq.fr/configurateur-table/ – kaina, žmonių skaičius ir kambario patikra (verified).
- S5 https://dutchstudio.co.uk – pradžia be žymų ir kortelių, vienas CTA (verified).
- S6 https://www.devolkitchens.co.uk – ramybę kuria nuotraukos, ne dekoras (verified).
- S7 https://timberwood.lt – skaičių blokas be šaltinių atrodo šabloniškai (verified).
- S8 https://wewood.lt – kainos matomos iškart (verified).
- Competitor scores (evaluation.md, preliminarūs, iš V3 tyrimo): WoodQ 36/52, EJ Furniture 33/52, Dutch Studio 34/52, Taurų baldai 30/52.
- S9 https://interi.lt, S10 https://woodaim.com, S11 https://forma-objektas.lt – ta pati serifo ir kreminės kryptis (verified).
- Rizika: V1 stilius (serifas, kreminė, kursyvinis žodis) Lietuvos rinkoje dažnas. Išskiria žalia, tikra mediena nuotraukose ir funkcijos, todėl jas stipriname.

### Research → decisions
| Finding | Applied to | Decision in this design |
|---|---|---|
| S1, S5 mediena matoma pirmame ekrane (verified) | composition | Hero nuotrauka su mediniu stalu ir komoda; tamsėjimas tik po tekstu |
| S9–S11 kreminis fonas dažnas (verified) | colour | Žalia tampa ryškesne tapatybe: nuotrauka, CTA ir tamsios skiltys vienos žalios šeimos |
| S2 antraštė įvardija prekę (verified) | type | Po Playfair antrašte – vienas konkretus Manrope sakinys apie baldus ir matmenis |
| S3, S4, S8 įrankis, kaina ir kambario patikra (verified) | functions | Konfigūratorius su kaina, vietomis ir kambario patikra; konfigūracija keliauja į užklausą |
| V1 matavimas: TBT 1,2 s (verified, https://ehodazas.github.io/azuolo-baldai/) | motion | GSAP pašalinama; lieka trumpos CSS animacijos |

## Motion plan (personality: ramus, šiltas; leading lens: Jakub, formose – Emil)
- Lieka: nuotraukų priartėjimas užvedus, akordeonas, filtrai, mygtukų paspaudimas.
- Pašalinama: skaitliukai, antraščių atsiradimas po žodį, hero paralaksas, slinkties ženklas, slenkanti proceso juosta.
- Nauja: vienas ramus skilčių atsiradimas (iki 0,5 s, tik CSS), brėžinio dydžio kaita 0,26 s. Sumažinto judesio režime – be judesio.

- Motion pass: animate – palikti tik mygtukų, meniu, akordeono, įsiminimo, brėžinio ir nuotraukų judesiai, animuojami transform, opacity ir spalva; choreograph – skiltis atsiranda kaip vienas blokas, be vaikų pakopų; hero, antraštės ir kainos nejuda.

## Tokens
Žalia #2E5A4C, tamsi #17251F, mėtinė #BCD6C9 (tik ant tamsaus), kreminė #F6F2EA / #EDE6D9, paviršius #FFFDF9, ąžuolo #A8743F (fokusas, pastabos). Tekstas #1B1F1C, antrinis #585F5A (patamsintas iš #646B66 dėl kontrasto). Playfair Display 400–500 ir kursyvas, Manrope 400–700, abu vietiniai, 52 KB. Kampai 10 / 14 / 22 px ir apvalūs mygtukai.

## Business functionality
| Feature | Behaviour | Test tag |
|---|---|---|
| Navigacija | „Baldai“ sąrašas, meniu telefone, seni adresai nukreipiami | @navigation |
| Pradžia | Stalo skaičiuoklė ir greita kortelė perduoda pasirinkimus | @home |
| Projektai | Filtrai adrese, nuotraukų langas, 9 puslapiai | @filters, @gallery |
| Mediena | 2 pavyzdžiai greta, perkėlimas į konfigūratorių | @wood |
| Konfigūratorius | 7 parametrai, kaina, vietos, kambario patikra | @calculator, unit |
| Mano projektas | Įsiminti, atšaukti, išlieka (localStorage `ab1-projektas`) | @favourites |
| Užklausa | Kontekstas, failai, klaidos, demonstracinė būsena | @contact-form |
| Kainos | Skirtukai, pavyzdinių kainų žyma | @prices |

## Acceptance criteria
- [x] Testai, axe, WebKit, 320–1920 px (rezultatai README).
- [ ] Tikri kontaktai, kainos, nuotraukos; PHP serveris; tikras telefonas – neatlikta.

## Decisions log
- 2026-12-30 – tekstų etapas (`v1-tekstai`, pagal `TEKSTU-AUDITAS.md`): H1 „Baldai pagal individualų užsakymą“, meniu 5 punktai, konfigūratorius po „Baldai“, „Mano projektas“ → „Išsaugoti pasirinkimai“, be kursyvo antraštėse, greita užklausa kontaktuose, techniniai teiginiai patikrinti.
- 2026-12-30 – konfigūratoriaus kambario ribos 90/70 → 110/80 cm; kainos formulė nekeista.
- 2026-12-30 – H1 „Baldai iš ąžuolo…“ → „Mediniai baldai, kurie lieka kartoms“: nuotraukoje tamsesnė mediena, siūlomos kelios rūšys.
- 2026-12-30 – greita forma su telefonu pakeista kortele, kuri perduoda baldą ir matmenis į pilną užklausą: be serverio skambučio žadėti negalima.
- 2026-12-30 – puslapius generuoja `build.mjs` (kaip V3): 25 puslapiai su viena antrašte ir vienu turinio šaltiniu.
- 2026-12-30 – V1 tobulinama atskiroje šakoje; V2 ir V3 nekeičiamos.
- 2026-12-30 – hero: patvirtintas variantas A (Unsplash 1770988962875).
