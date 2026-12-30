# DESIGN.md – Ąžuolo Baldai V1, kryptingas tobulinimas

> Vieša versija – `main` (https://ehodazas.github.io/azuolo-baldai/). Žymos: `v1-pries-tobulinima`, `v1-pries-tekstus`, `v1-pries-dizaina`.
> **Būsena: 2026-12-30 užbaigta ir paskelbta (`main`).** Paskutinis skelbimas 2026-12-31 (kvietimas ir poraštė); atkūrimo žyma prieš jį – `v1-pries-poraste`.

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
| Greita užklausa | Pašalinta (`v1-poraste`) | Pakeista kvietimu į pilną užklausą |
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

## Dizaino etapas 2026-12-30 (baldų katalogas)
**Mintis:** svetainė skaitoma kaip gamintojo katalogas: nuotrauka, po ja pavadinimas, daugiau nieko. Žalia lieka veiksmams, ikonėlėms, kontaktams ir poraštei.

Peržiūrėta 1366 px pločiu (tą pačią dieną). Room & Board (https://www.roomandboard.com/catalog/made-for-you/custom-tables) mūsų naršyklę užblokavo – **neperžiūrėta**.
| Matyta | Sprendimas |
|---|---|
| deVOL: nuotraukos 296×370, stačiais kampais, pavadinimas po nuotrauka 18 px, H2 tik 24 px, pradžia 5 631 px | Pavadinimai po nuotraukomis, kampai 4 px, H2 iki 40 px (buvo 56), pradžia ~5 700 px |
| Estuba: 761×372 šalia 353×507 – mišrios proporcijos | Kategorijos 7/5 ir 5/3/4, projektai 5/7, 4/4/4, 4/8, 6/6 |
| Woodaim: du dideli darbai (580×435) iškart po hero, tekstas po jais | Po hero – iškart baldai; „apie“ skilties nebėra |
| Jardan: medžiagų pavyzdžiai ~170–200 px, tik pavyzdys ir pavadinimas | Medžiagų biblioteka: 4 pavyzdžiai eilėje su paskirtimi, be dviejų didelių blokų |
| EJ Furniture: eiga vienoje eilėje, trumpi sakiniai | Penki žingsniai eilėje su linijinėmis ikonėlėmis, 393 px (buvo 850) |
| Artisan Born: nuotraukos 404×337, medienos pasirinkimas pagal pavyzdį | Konfigūratoriuje – tekstūrų, formų ir kojų miniatiūros |
| Furnity 6 567, EJ 4 277, Sapelli 4 444 px pradžios | Trumpesnė pradžia rinkoje įprasta |

**Atsisakyta:** užrašai virš antraščių, kortelės su šešėliais, tekstas ant nuotraukų, kapsulės (liko tik CTA mygtukai), tamsūs blokai puslapių viduryje, akordeonas trims trumpiems atsakymams, medienos palygintojas (keturios rūšys ir taip greta).

**Skiriamoji detalė – stalo vaizdas:** `viewSVG` (`src/client/stalas.js`) kiekvieną tašką skaičiuoja iš matmenų, todėl proporcijos tikros; tekstūra – tos pačios rūšies nuotrauka. Be 3D bibliotekos ir be fotorealizmo pretenzijos. Atsako į klausimą „kaip atrodys mano dydžio stalas?“. Testas @calculator.

**Nuotraukos:** penkių per šiltų interjerų sotis sumažinta (`TONE`, `src/images.mjs`); medienos pavyzdžiai nekeisti.

**Nepriklausomas auditas (qa-reviewer, 2026-12-30): 7,8/10, blokuojančių nėra.** Pataisyta: konfigūratorius mažame nešiojamajame ir telefone, stalų puslapio nuotrauka, kontaktai formos pradžioje, kategorijų nuotraukos nebesikartoja su projektų kortelėmis (išskyrus lentyną ir lovą – kitų nuotraukų nėra), brėžinio užrašai telefone, skirtukų kraštas, 44 px plotai, HTML struktūra, nebenaudojamas CSS. Atmesta: metalinis rėmas iš šono matomas kaip linija – brėžinys teisingas. Lieka: medienos pavyzdžių spalva (reikia tikrų pavyzdžių), ilgo stalo sutvirtinimas (tvirtina gamintojas).

## Galutinis kokybės etapas 2026-12-30
Atskaitos taškas: žyma `v1-dizainas-8.3`. Problemų registras ir sprendimai:
| Problema | Atkartota | Sprendimas |
|---|---|---|
| Nuoroda su konfigūracija ~0,35 s rodo 1 350 € ir ąžuolą | Taip (1,6 Mb/s, 150 ms, be talpyklos) | Kol būsena atkuriama, rodoma „Įkeliamas pasirinktas stalas…“; moduliai įkeliami iš anksto |
| Išsaugotų pasirinkimų puslapis ~0,4 s sako „dar nėra“ | Taip | Neutralus įkėlimo tekstas; skaičius prie ikonėlės tik kai > 0 |
| Nuotraukos langas ~0,26 s tuščias | Taip | Iš karto rodoma jau įkelta miniatiūra, didelė pakeičia ją toje pačioje vietoje |
| Tušti kategorijų vaizdai greitai slenkant | Taip, greitai slenkant lėtame ryšyje (vietoje iki 4, per githack iki 6 dėl papildomų nukreipimų) | Kiekviena nuotrauka turi ~150 B suliejusią miniatiūrą; dvi pirmos kategorijos kraunamos iškart |
| Filtras palieka tuščią dešinę pusę | Taip | Maketas pagal skaičių: 1 – nuotrauka ir aprašymas, 2 – 7/5, 3 – 4/4/4 |
| Kategorijos vardininku po „Ką gaminame“ | Taip | Laukas `make` galininku; navigacija – vardininku |
| Stalo vaizdas kompiuteriškas, ąžuolas oranžinis | Taip | Ąžuolo skenas Poly Haven (CC0), rievės kojose, minkštas šešėlis, šviesos perėjimas, metalo blyksnis, artesnis mastelis |

Nuotraukos: penkioms grupėms parinkti nauji Unsplash kadrai (`src/photos/SALTINIAI.txt`), nebesikartojantys projektų kortelėse; lovos projektas gavo antrą tikrą tos pačios lovos kadrą. Beržo, uosio ir riešutmedžio pavyzdžiai nekeisti.

**Antras nepriklausomas auditas (qa-reviewer): 7,6/10, 1 blokuojanti klaida.** Pataisyta: projektų kortelės pasiekiamos klaviatūra (`display:contents` nuoroda buvo nefokusuojama; pridėtas testas), stalų nuotrauka, dvi to paties stalo versijos užklausoje, uosio pavyzdys (Poly Haven, CC0), tamsios virtuvės kadras, „Atgal“ ir filtrai, 320×568 ir 1366×650 konfigūratorius, skirtukai planšetėje, pastaba stalams nuo 240 cm, 14 kalbos pataisų. Neperimta: galininkas kategorijose (savininko sprendimas), eigos ikonėlės (savininko prašymas). Lieka: beržo pavyzdys oranžinis (patikimo laisvo šaltinio nerasta).

## „Apie mus“ etapas 2026-12-30 (šaka `v1-apie`, žyma `v1-pries-apie`)
Peržiūrėta naršyklėje 1366 px pločiu (tekstas, antraščių dydžiai, vaizdas). Telefono pločiu konkurentai neperžiūrėti.
| Svetainė | Matyta | Sprendimas pas mus |
|---|---|---|
| Estuba | 174 ž. (su poraštės duomenimis), H1 48 px, medžiagų sąrašas, abstraktūs sakiniai; pirmas ekranas kraunantis tuščias | Konkretūs veiksmažodžiai; turinys matomas iškart |
| Woodiamo | 323 ž., „Mūsų istorija“, „Mūsų vertybės“, tekstas ir nuotrauka greta | Tekstas greta nuotraukos; istorijos nekuriame, nes duomenų nėra |
| Taubaldis | ~357 ž. su meniu, veikla, medžiagos, 18 mėn. garantija | Pirmas sakinys pasako veiklą; garantija – klausimas būsimam klientui |
| Sapelli | 109 ž., „Gaminame baldus namams, biurams ir parduotuvėms“ | „Kam gaminame baldus“ su naudininku |
| deVOL | 170 ž., 1351×500 dirbančio staliaus nuotrauka, H1 24 px | Didelė gamybos nuotrauka iškart po antrašte |
| Curtis | 688 ž., penkių rodiklių juosta tamsiame bloke | Keturi rodikliai šviesioje eilutėje su linijomis |
| Evolution (pradžia) | Eilutės su plona linija: pavadinimas kairėje, tekstas dešinėje; pasislinkusios nuotraukos | Gamybos kompetencijos eilutėmis, dvi persidengiančios nuotraukos |
| D'Fine | 278 ž., daug reklaminių būdvardžių | Jų vengiame |

Rodikliai ir komandos aprašymas – `ABOUT` faile `src/data.mjs`. Laukas `demo: true` pats rodo pastabą „Skaičiai pavyzdiniai“; įrašius tikrus duomenis ir ištrynus lauką pastaba dingsta.

| Judesys | Kur | Kodėl |
|---|---|---|
| Atsivėrimas iš vidurio 1,1 s | Viršutinė nuotrauka | Vienintelis įkėlimo momentas; nuotrauka matoma nuo pradžios |
| Skaičiavimas 0,4–1,1 s, vieną kartą | Rodikliai | Atkreipia dėmesį; HTML jau įrašyta galutinė reikšmė |
| Atidengimas iš apačios | Staklių nuotrauka | Pagal slinktį |
| Lėtas poslinkis | Maža nuotrauka | Gylis; tik nuotrauka, ne tekstas |
| Brėžiamos linijos | Kompetencijos | Eiliškumas |
| Atidengimas iš šono | Komandos ir pradžios nuotrauka | Kita kryptis nei gamyboje |
| Nusipiešiančios ikonėlės | Klientų grupės | Smulkus akcentas |

Atmesta: istorijos laiko juosta (nėra duomenų, būtų išgalvota); GSAP (viską atlieka CSS `animation-timeline`; kur nepalaikoma, turinys tiesiog matomas).

**Nepriklausomas auditas: 7/10, 1 blokuojanti pastaba.** Pataisyta: viršutinė nuotrauka (priminė banglentę) ir visas rinkinys – keturi vieno fotografo kadrai iš tų pačių dirbtuvių; nuotraukų atidengimas (`overflow:hidden` tėvas tampa `view()` slinkties konteineriu, todėl keista į `overflow:clip`; taip pat atgijo kategorijų ir projektų nuotraukų priartėjimas); „Kas nurodoma sutartyje“ vietoj pasikartojančių komandos rolių; antraštės prieš nuotraukas telefone; aiškesnė demonstracinė žyma; meniu be JavaScript; 9 teksto pataisos. Neperimta: skaičių animacija ir ikonėlės (savininko prašymas; skaičiuojama nuo 60 %, tik dideli skaičiai).

**Pasitikėjimo auditas – ką turi pateikti įmonė:** įmonės duomenys ir kontaktai; metai rinkoje, projektų ir darbuotojų skaičius; savos dirbtuvių, komandos ir darbų nuotraukos (su klientų sutikimu); garantijos trukmė ir sąlygos; avansas ir mokėjimo tvarka; tipinės gamybos trukmės; aptarnaujama teritorija ir atvykimo kaina; kas atlieka montavimą ir atsako už matavimo klaidas; naudojamos furnitūros gamintojai; kainos ir stalo formulė; tikri atsiliepimai; privatumo politikos duomenys.
Svetainėje jau aiškiai pateikta: gamybos specifika, kompetencijos, eiga, medžiagos, kainos principai, priežiūra, kontaktai (pavyzdiniai).

## Užbaigimo etapas 2026-12-30 (šaka `v1-final`, žymos `v1-apie-8.4`, `v1-pries-apie`)
| Pastaba | Rezultatas |
|---|---|
| Sulietos nuotraukos slenkant | Slenkant įprastu greičiu neatkartota (20 ir 1,6 Mb/s, githack ir GitHub Pages: 0). Atkartota **nušokus žemyn**: 107–146 ms (20 Mb/s), 529 ms (4 Mb/s), 1 240 ms (1,6 Mb/s). Po pataisos 11, 2 ir 395 ms: po `load` likusios nuotraukos parsiunčiamos fone po tris (ne `saveData` ir ne 2G); kortelėms iki 1200 px pločio, nes 1800 px AVIF iškodavimas čia trunka iki 360 ms |
| Persidengiantys vaizdai | Priežastis – View Transitions: puslapių perėjimas ir filtras maišė seną bei naują vaizdą. Pašalinta; filtras – 180 ms paryškėjimas, projekto nuotrauka – 0,9 s nurimimas |
| Neveikiantis pašalinimas | **Tikra klaida:** per pirmas ~250 ms po perėjimo paspaudimą gaudavo `html`, ne mygtukas. Dingo kartu su perėjimu; testas @favourites |
| Nėra miniatiūrų | Neatkartota: miniatiūros buvo, bet lėtai kraunantis matėsi tuščias langelis. Pridėta suliejusi miniatiūra |
| Oranžinis beržas | Pakeistas: „Furnier messerbirke“, MatthiasKabel, CC BY-SA 3.0, spalvos nekeistos |

**Galutinis nepriklausomas auditas: 7,5/10, P0 nėra, vienas P1.** P1: keturiuose puslapiuose „Baldai“ meniu neatsidarė, nes `app.js` buvo įkeliamas du kartus (su `?v=` ir be); buvo ir viešoje versijoje. Pataisyta visa: vienoda versija visuose importuose ir testas 13 puslapių, konsolės klaidos keičiant formą, „Atšaukti“ klaviatūra, meniu riba `em` vienetais, forma be JavaScript, privatumo tekstas be spragų, skirtukų matomumas, 20 MB riba, 4 tekstai. `gate:final` po pataisymų: PASS, 627 testai.

## Motion plan (personality: ramus; leading lens: Emil įrankiams, Jakub nuotraukoms)
| Elementas | Judesys | Paskirtis |
|---|---|---|
| Hero nuotrauka | mastelis 1.045 → 1, 1,6 s, vieną kartą; tekstas nejuda | nuotaika |
| Kategorijų ir projektų nuotraukos | mastelis 1.09 → 1 pagal slinktį (`animation-timeline`, kur palaikoma) | gylis |
| Užsakymo eiga | linija tarp žingsnių nusibrėžia pagal slinktį, iš kairės į dešinę | eiliškumas |
| Stalo vaizdas | dydžio ir formos kaita 260 ms, medienos perėjimas | būsena |
| Kaina | 180 ms tik paspaudus pasirinkimą; tempiant slankiklį – iškart | grįžtamasis ryšys |
- Pašalinta: visų skilčių atsiradimas (fade-in). Sumažinto judesio režime judesio nėra, turinys tas pats.
- Motion pass: animate – palikti tik judesiai su įvardyta paskirtimi, transform ir opacity; choreograph – eigos linija yra vienintelė seka, jos dalys persidengia, ikonėlės ir tekstai statiški.

## Tokens
Žalia #2E5A4C, tamsi #17251F, mėtinė #BCD6C9 (tik ant tamsaus), kreminė #F6F2EA / #EDE6D9, paviršius #FFFDF9, ąžuolo #A8743F (fokusas). Tekstas #1B1F1C, antrinis #585F5A. Playfair Display 400–500, Manrope 400–700 (vietiniai). Skalė: hero iki 70, H1 iki 56, H2 iki 40, H3 iki 26, tekstas 16, smulkus 14–15 px. Kampai 4 px nuotraukoms, 6 px laukams; apvalūs tik CTA mygtukai.

## Business functionality
| Feature | Behaviour | Test tag |
|---|---|---|
| Navigacija | „Baldai“ sąrašas, meniu telefone, seni adresai nukreipiami | @navigation |
| Pradžia | Stalo skaičiuoklė perduoda pasirinkimus; pabaigos kvietimas veda į užklausą | @home |
| Apie mus | Rodikliai su pavyzdinių duomenų žyma, nuorodos, judesys | @about |
| Projektai | Filtrai adrese, nuotraukų langas, 9 puslapiai | @filters, @gallery |
| Medžiagos | 4 rūšių biblioteka: didinimas, išsaugojimas, perkėlimas į konfigūratorių | @wood |
| Konfigūratorius | 7 parametrai, kaina, vietos, kambario patikra | @calculator, unit |
| Išsaugoti pasirinkimai | Išsaugoti, atšaukti, išlieka (localStorage `ab1-projektas`) | @favourites |
| Užklausa | Kontekstas, failai, klaidos, demonstracinė būsena | @contact-form |
| Kainos | Skirtukai, pavyzdinių kainų žyma | @prices |

## Acceptance criteria
- [x] Testai, axe, WebKit, 320–1920 px (rezultatai README).
- [ ] Tikri kontaktai, kainos, nuotraukos; PHP serveris; tikras telefonas – neatlikta.

## Decisions log
- 2026-12-30 – pabaiga ir poraštė (`v1-poraste`, savininko prašymu): tamsi kontaktų sekcija ir greita kortelė pakeistos šviesiu kvietimu; DUK perkelti į `procesas.html#duk`; „Kontaktai“ meniu veda į to paties puslapio poraštę. Peržiūrėtos poraštės (2026-12-30, naršyklėje): „Evolution Furniture“ – maža tamsi juosta po šviesia sekcija; „Estuba“ – kontaktai šalia rekvizitų; „Jardan“ – sugrupuotos nuorodos, bet telefone 1 906 px (vengtina). Pritaikyti tik principai. Aukštis: kompiuteryje 507 → 355 px, telefone 943 → 650 px (pradžios 702 → 650, nes ten kontaktų anksčiau nebuvo). Judesys: tekstas ir mygtukai pakyla 28 px įslinkus (CSS `view()`), visada matomi: permatomumo atsisakyta, nes `gate:final` jį pagrįstai atmetė (turinys nuo pradžių turi būti matomas).

- 2026-12-30 – hero kryptis ir nuotrauka išlaikyta; tekstas pakeltas ant sienos, kad matytųsi stalas, aukštis iki 820 px. Paletė ir šriftai nekeisti, todėl atskiro eskizo nereikėjo.
- 2026-12-30 – kainos formulė nekeista; testuojamos 1 350, 1 790 ir 1 630 € reikšmės.
- 2026-12-30 – tekstų etapas (`v1-tekstai`, pagal `TEKSTU-AUDITAS.md`): H1 „Baldai pagal individualų užsakymą“, meniu 5 punktai, konfigūratorius po „Baldai“, „Mano projektas“ → „Išsaugoti pasirinkimai“, be kursyvo antraštėse, greita užklausa kontaktuose, techniniai teiginiai patikrinti.
- 2026-12-30 – konfigūratoriaus kambario ribos 90/70 → 110/80 cm; kainos formulė nekeista.
- 2026-12-30 – H1 „Baldai iš ąžuolo…“ → „Mediniai baldai, kurie lieka kartoms“: nuotraukoje tamsesnė mediena, siūlomos kelios rūšys.
- 2026-12-30 – greita forma su telefonu pakeista kortele, kuri perduoda baldą ir matmenis į pilną užklausą: be serverio skambučio žadėti negalima.
- 2026-12-30 – puslapius generuoja `build.mjs` (kaip V3): 25 puslapiai su viena antrašte ir vienu turinio šaltiniu.
- 2026-12-30 – V1 tobulinama atskiroje šakoje; V2 ir V3 nekeičiamos.
- 2026-12-30 – hero: patvirtintas variantas A (Unsplash 1770988962875).
