// Visas svetainės turinys, kurį verslas keis dažniausiai. Pakeitus: npm run build
// SVARBU: kontaktai ir kainos yra pavyzdiniai, projektai – iliustraciniai pavyzdžiai, o ne atlikti darbai.

export const SITE = {
  name: 'Ąžuolo Baldai',
  phone: '+370 600 00000', phoneHref: '+37060000000', email: 'info@azuolobaldai.lt',
  address: 'Pramonės pr. 00, Kaunas', hours: 'I–V 8:00–17:00',
  // Galutinis adresas (kanoninėms nuorodoms ir sitemap). Tuščia = nerašoma, puslapiai pažymimi noindex.
  url: 'https://ehodazas.github.io/azuolo-baldai',
};

export const CATEGORIES = [
  {
    id: 'stalai', nav: 'Stalai', title: 'Stalai pagal jūsų ilgį ir formą', one: 'Stalas',
    hero: 'stalas-a1', pos: '40% 60%', heroPos: '30% 62%',
    lead: 'Valgomojo, darbo ir kavos stalai. Ilgį ir formą parenkame pagal kambarį ir žmonių skaičių, o ne pagal katalogą.',
    types: [['valgomojo', 'Valgomojo stalas'], ['istraukiamas', 'Ištraukiamas stalas'], ['kavos', 'Kavos staliukas'], ['rasomasis', 'Rašomasis stalas'], ['kedes', 'Kėdės'], ['suoliukas', 'Suolas']],
    facts: [
      ['Vietos žmogui', 'Patogiai valgant vienam žmogui reikia apie 60 cm stalo krašto. Prie 180 cm stalo su kojomis kampuose patogiai telpa šeši.'],
      ['Tarpas iki sienos', 'Kad būtų galima atitraukti kėdę ir praeiti, nuo stalo krašto iki sienos palikite bent 80–90 cm.'],
      ['Medienos judėjimas', 'Masyvo stalviršis per metus šiek tiek plečiasi ir traukiasi į plotį. Todėl prie rėmo jis tvirtinamas taip, kad galėtų judėti.'],
      ['Aukštis', 'Įprastas valgomojo stalo aukštis yra 74–76 cm. Jei kėdes jau turite, išmatuokite porankių aukštį.'],
    ],
    prices: [
      ['Valgomojo stalas, ąžuolas, 180 × 90 cm', 'Medinės kojos, alyva', 'nuo 1 350 €'],
      ['Ištraukiamas valgomojo stalas', 'Pailgėja iki 280 cm', 'nuo 1 890 €'],
      ['Rašomasis stalas', 'Su stalčiumi ir vieta kabeliams', 'nuo 690 €'],
      ['Kavos staliukas', 'Ąžuolas, uosis arba riešutmedis', 'nuo 420 €'],
      ['Suolas', 'Iki 200 cm ilgio', 'nuo 340 €'],
      ['Kėdė', 'Masyvo rėmas, minkšta sėdynė', 'nuo 260 €'],
    ],
  },
  {
    id: 'virtuves', nav: 'Virtuvės', title: 'Virtuvės, suplanuotos pagal jūsų sienas ir techniką', one: 'Virtuvė',
    hero: 'virtuve-b1', pos: '50% 55%', heroPos: '50% 50%',
    lead: 'Fasadai, stalviršiai ir salos. Pradedame nuo langų, vamzdynų ir technikos, tada parenkame spintelių plotius.',
    types: [['visa', 'Visa virtuvė'], ['fasadai', 'Tik fasadai'], ['stalvirsis', 'Stalviršis'], ['sala', 'Virtuvės sala']],
    facts: [
      ['Technika pirmiausia', 'Orkaitės, šaldytuvo ir indaplovės modelius geriausia žinoti prieš projektą: nuo jų priklauso spintelių plotis ir vėdinimo tarpai.'],
      ['Stalviršio aukštis', 'Įprastas aukštis yra apie 90 cm, bet aukštesniam žmogui patogiau 93–95 cm. Tai keičiame projekte, o ne vėliau.'],
      ['Praėjimas prie salos', 'Tarp virtuvės linijos ir salos palikite bent 100 cm, kad atidarytos indaplovės durelės neužtvertų kelio.'],
      ['Medinis stalviršis', 'Prie plautuvės medieną reikia prižiūrėti dažniau. Jei to nenorite, medį palikite salai, o prie plautuvės rinkitės akmenį ar kompozitą.'],
    ],
    prices: [
      ['Laminuotos plokštės (MDP) virtuvė', 'Kaina už bėginį metrą', 'nuo 650 €/m'],
      ['Virtuvė su dažyto MDF fasadais', 'Matiniai arba pusiau matiniai', 'nuo 980 €/m'],
      ['Virtuvė su ąžuolo masyvo fasadais', 'Alyva arba lakas', 'nuo 1 450 €/m'],
      ['Ąžuolo masyvo stalviršis', '40 mm storio', 'nuo 280 €/m'],
      ['Virtuvės sala', 'Su stalčiais ir atvira lentyna', 'nuo 1 900 €'],
    ],
  },
  {
    id: 'spintos', nav: 'Spintos', title: 'Spintos nuo sienos iki sienos', one: 'Spinta',
    hero: 'spinta-a1', pos: '60% 55%', heroPos: '62% 60%',
    lead: 'Įmontuotos spintos, drabužinės ir prieškambario baldai. Nišose, po nuožulniu stogu ir iki pat lubų.',
    types: [['imontuota', 'Įmontuota spinta'], ['stumdoma', 'Spinta stumdomomis durimis'], ['drabuzine', 'Drabužinė'], ['prieskambaris', 'Prieškambario baldai']],
    facts: [
      ['Gylis', 'Drabužiams ant pakabų reikia apie 60 cm gylio. Stumdomoms durims pridėkite dar maždaug 10 cm bėgeliams.'],
      ['Varstomos ar stumdomos', 'Varstomos durys leidžia matyti visą spintą iš karto. Stumdomos praverčia ten, kur priešais lieka mažiau nei 60 cm.'],
      ['Nelygios sienos', 'Senesniuose namuose sienos dažnai nėra statmenos. Todėl nišą matuojame keliuose aukščiuose, o tarpą uždengiame derinamąja juosta.'],
      ['Vidus svarbiau už fasadą', 'Prieš projektą suskaičiuokite, kiek drabužių kabinate, o kiek lankstote. Nuo to priklauso strypų ir stalčių santykis.'],
    ],
    prices: [
      ['Spinta stumdomomis durimis', 'Iki lubų', 'nuo 720 €/m'],
      ['Įmontuota spinta varstomomis durimis', 'Faneruoti arba dažyti fasadai', 'nuo 890 €/m'],
      ['Drabužinė be durų', 'Strypai, lentynos, stalčiai', 'nuo 1 200 €'],
      ['Prieškambario baldai', 'Batams, paltams ir sėdimoji vieta', 'nuo 780 €'],
    ],
  },
  {
    id: 'lentynos', nav: 'Lentynos', title: 'Lentynos ir svetainės baldai', one: 'Lentyna',
    hero: 'lentyna-a1', pos: '50% 45%', heroPos: '50% 42%',
    lead: 'Knygų sienos, TV baldai, komodos ir indaujos. Atviros ir uždaros dalys suplanuojamos pagal tai, ką jose laikysite.',
    types: [['lentynos', 'Lentyna ar knygų siena'], ['tv', 'TV baldas'], ['komoda', 'Komoda'], ['indauja', 'Indauja']],
    facts: [
      ['Knygų svoris', 'Metras knygų sveria apie 20–30 kg. Ilgesnėms nei 80–90 cm lentynoms reikia storesnės plokštės arba atramos per vidurį.'],
      ['Lentynų gylis', 'Daugumai knygų pakanka 25 cm, albumams ir indams – 30–35 cm. Gilesnėje lentynoje daiktai pasislepia antroje eilėje.'],
      ['Laidai', 'TV baldui iš anksto numatome angas laidams, vietą maršrutizatoriui ir oro tarpą technikai.'],
      ['Tvirtinimas', 'Aukštas baldas turi būti tvirtinamas prie sienos. Tvirtinimo būdas priklauso nuo to, ar siena mūrinė, ar iš gipso kartono.'],
    ],
    prices: [
      ['Lentyna, knygų siena ar TV baldas', 'Priklauso nuo pločio, aukščio ir uždarų dalių', 'pagal sąmatą'],
      ['Komoda', '4–6 stalčiai', 'nuo 890 €'],
      ['Kavos staliukas prie komplekto', 'Ta pati mediena ir apdaila', 'nuo 420 €'],
    ],
  },
  {
    id: 'lovos', nav: 'Lovos', title: 'Lovos ir miegamojo baldai', one: 'Lova',
    hero: 'lova-a1', pos: '50% 60%', heroPos: '46% 60%',
    lead: 'Lovos, naktinės spintelės ir komodos iš tos pačios medienos, kad miegamasis neatrodytų surinktas iš atskirų komplektų.',
    types: [['lova', 'Lova'], ['lova-deze', 'Lova su patalynės dėže'], ['naktine', 'Naktinė spintelė'], ['komoda', 'Komoda']],
    facts: [
      ['Čiužinys pirmiau rėmo', 'Lovos rėmą projektuojame pagal turimą arba išsirinktą čiužinį: skiriasi ne tik plotis, bet ir storis.'],
      ['Aukštis', 'Patogu, kai čiužinio viršus yra 45–55 cm aukštyje. Žemesnė lova atrodo lengviau, iš aukštesnės lengviau atsikelti.'],
      ['Oras po čiužiniu', 'Grotelės arba lentjuostės leidžia čiužiniui vėdintis. Lovoje su patalynės dėže tam reikia vėdinimo angų.'],
      ['Surinkimas', 'Lova į butą atvežama dalimis. Jungtys parenkamos taip, kad ją būtų galima išardyti ir surinkti kraustantis.'],
    ],
    prices: [
      ['Lova 160 × 200 cm, ąžuolo masyvas', 'Su grotelėmis, be čiužinio', 'nuo 1 490 €'],
      ['Lova su patalynės dėže', 'Pakeliamas pagrindas', 'nuo 1 790 €'],
      ['Naktinė spintelė', 'Stalčius ir atvira lentyna', 'nuo 320 €'],
      ['Komoda', '4–6 stalčiai', 'nuo 890 €'],
    ],
  },
];

// Projektų PAVYZDŽIAI. Nuotraukos iliustracinės (Unsplash). Aprašoma, kas matoma, ir kaip tokį baldą būtų galima gaminti.
export const PROJECTS = [
  {
    slug: 'istraukiamas-stalas', cat: 'stalai', title: 'Ištraukiamas stalas šešiems', year: null,
    images: [['stalas-a1', 'Medinis ištraukiamas stalas su šešiomis kėdėmis, matoma stalviršio sandūra', '40% 60%'], ['stalas-a3', 'Stalo kampas iš arti: įstrižai nupjautas stalviršio kraštas ir kvadratinė koja', '40% 60%'], ['stalas-a2', 'Visas stalas su kėdėmis ir komoda prie sienos', '50% 70%']],
    lead: 'Kasdien – stalas keturiems ar šešiems, per šventes – ilgesnis. Stalviršio sandūra lieka matoma, todėl ją verta suplanuoti kaip piešinio dalį.',
    purpose: 'Valgomasis, kuriame svečiai būna kelis kartus per metus',
    materials: 'Medienos masyvas, minkštos sėdynės',
    build: [['Stalviršis', 'Dvi dalys, tarp kurių įdedama pailginimo plokštė. Rievės abiejose dalyse eina ta pačia kryptimi, kad ištrauktas stalas atrodytų vientisas.'], ['Kojos', 'Kvadratinės, sujungtos su rėmu dygiu ir lizdu. Kampuose jos neatima vietos sėdintiems šonuose.'], ['Kraštas', 'Nuožulniai nupjauta apatinė briauna: stalviršis atrodo plonesnis, nors medienos storis nesumažintas.']],
    check: 'Ištraukto stalo ilgį, tarpą iki komodos ir tai, kur laikysite pailginimo plokštę.',
    span: 'a',
  },
  {
    slug: 'virtuve-su-sala', cat: 'virtuves', title: 'Virtuvė su sala ir šviesiais fasadais',
    images: [['virtuve-a1', 'Virtuvė su šviesiais medžio rašto fasadais, juodu salos stalviršiu ir apšviestu cokoliu', '50% 60%'], ['virtuve-a2', 'Ta pati virtuvė nuo salos pusės: platus langas ir apatinės spintelės po juo', '50% 60%']],
    lead: 'Lygūs fasadai be rėmų, todėl vaizdą kuria medžio raštas. Po langu – tik apatinės spintelės, kad šviesa pasiektų salą.',
    purpose: 'Šeimos virtuvė, sujungta su valgomuoju',
    materials: 'Faneruoti arba medžio rašto fasadai, akmens tipo stalviršiai',
    build: [['Fasadai', 'Raštas parenkamas vertikaliai per visą aukštį: stalčių ir durelių rievės susieina.'], ['Cokolis', 'Įgilintas, su šviesos juosta. Maitinimo vietą reikia numatyti dar prieš grindų klojimą.'], ['Sala', 'Dviejų pusių: iš vienos – indaplovė ir stalčiai, iš kitos – vieta kėdėms.']],
    check: 'Langų palangių aukštį, gartraukio išvadą, elektros ir vandens taškus salai.',
    span: 'b',
  },
  {
    slug: 'arkine-lentyna', cat: 'lentynos', title: 'Arkinė lentyna su spintelėmis',
    images: [['lentyna-a1', 'Į sieną įleista arkinė lentyna su medienos nugarėle, apačioje – šviesiai pilkos spintelės', '50% 45%']],
    lead: 'Viršuje – atviros lentynos, apačioje – durelės tam, ko nenorite matyti. Arka įleista į sieną, todėl baldas neužima kambario gylio.',
    purpose: 'Svetainė ar valgomasis, kai norisi vienos ryškios vietos',
    materials: 'Faneruota nugarėlė ir lentynos, dažyto MDF durelės',
    build: [['Arka', 'Išorinis lankas pjaunamas pagal šabloną, nuimtą nuo tikros nišos, nes tinkuotas lankas retai būna tikslus.'], ['Vidurinė atrama', 'Dalija lentynas pusiau: jos gali būti plonesnės ir nelinksta.'], ['Du paviršiai', 'Mediena viduje, dažytas MDF išorėje. Durelės dažomos tuo pačiu tonu kaip siena.']],
    check: 'Nišos gylį, sienos konstrukciją ir maitinimą šviestuvui.',
    span: 'c',
  },
  {
    slug: 'spinta-ilgomis-rankenomis', cat: 'spintos', title: 'Spinta su ilgomis rankenomis',
    images: [['spinta-a1', 'Šviesi spinta iki lubų su vertikaliu medžio raštu ir plonomis juodomis rankenomis', '60% 55%']],
    lead: 'Lygūs fasadai ir ilgos juodos rankenos. Kitų detalių nėra, todėl rankena parenkama pirmiausia.',
    purpose: 'Miegamasis arba koridorius su viena laisva siena',
    materials: 'Faneruota arba medžio rašto plokštė, metalinės rankenos',
    build: [['Fasadai', 'Aukšti fasadai be horizontalių sandūrų. Kad nesikraipytų, į juos montuojami ištiesinimo profiliai.'], ['Vyriai', 'Aukštoms durims reikia 4–5 vyrių kiekvienai. Tikslus skaičius priklauso nuo svorio.'], ['Viršus', 'Tarp spintos ir lubų karnizo paliekamas tarpas arba derinamoji juosta.']],
    check: 'Lubų aukštį trijose vietose, karnizo išsikišimą ir grindų nuolydį.',
    span: 'd',
  },
  {
    slug: 'stalas-istrizomis-kojomis', cat: 'stalai', title: 'Stalas įstrižomis kojomis ir baldai prie jo',
    images: [['stalas-b1', 'Stalas šviesiu stalviršiu ir įstrižomis medinėmis kojomis, aplink – pilkos kėdės', '55% 45%'], ['stalas-b2', 'Įstriža stalo koja ir kėdės šonas iš arti, matomas sujungimas', '60% 50%'], ['stalas-b3', 'Valgomojo komplektas: stalas, komoda ir atvira lentyna', '40% 60%']],
    lead: 'Stalas, komoda ir lentyna iš tos pačios medienos. Įstriža koja kartojasi visuose balduose, todėl kambarys susidėlioja be papildomo dekoro.',
    purpose: 'Valgomasis, kurį norisi įrengti vienu užsakymu',
    materials: 'Medienos masyvas, šviesus stalviršis, audinys',
    build: [['Koja', 'Pakrypusi į vidų ir viršuje sujungta kampu. Tokiam sujungimui reikia didesnio skerspjūvio nei tiesiai kojai.'], ['Stalviršis', 'Išsikiša už kojų, todėl galuose patogu sėdėti.'], ['Komplektas', 'Visų baldų mediena atrenkama kartu, iš tos pačios siuntos, kad tonas sutaptų.']],
    check: 'Kėdžių plotį tarp kojų ir komodos gylį, kad liktų vietos praeiti.',
    span: 'e',
  },
  {
    slug: 'virtuve-su-stiklu', cat: 'virtuves', title: 'Tamsi virtuvė su stiklo spintelėmis',
    images: [['virtuve-b1', 'Tamsaus medžio rašto virtuvė su apšviestomis stiklinėmis spintelėmis ir marmuro rašto sienele', '50% 55%']],
    lead: 'Tamsūs fasadai atrodo sunkiai, kol tarp jų neatsiranda šviesos. Stiklinė eilė viršuje laiko indus ir apšviečia darbo vietą.',
    purpose: 'Virtuvė vienoje sienoje, matoma iš svetainės',
    materials: 'Tamsaus medžio rašto fasadai, metalo rėmai, stiklas',
    build: [['Stiklo spintelės', 'Plonas metalo rėmas su stiklu. Lentynos viduje taip pat gali būti stiklinės, kad šviesa pasiektų apačią.'], ['Šviesa', 'Šviestuvai įleidžiami į spintelės viršų, laidai paslepiami už nugarėlės.'], ['Stalviršis', 'Šviesus ir plonas, todėl atskiria tamsias dalis.']],
    check: 'Sienos tvirtumą viršutinėms spintelėms ir lizdų vietas virš stalviršio.',
    span: 'f',
  },
  {
    slug: 'lova-azuolo-remu', cat: 'lovos', title: 'Lova mediniu rėmu ir apvali spintelė',
    images: [['lova-a1', 'Lova šviesios medienos rėmu, šalia – apvali medinė naktinė spintelė', '50% 60%']],
    lead: 'Paprastas rėmas su žemu galvūgaliu. Kojūgalis atviras, todėl lova atrodo lengva, o po ja nesunku išsiurbti.',
    purpose: 'Miegamasis, kuriame lova stovi viduryje',
    materials: 'Medienos masyvas, alyva',
    build: [['Rėmas', 'Šoninės lentos prie kojų tvirtinamos išardomomis jungtimis.'], ['Galvūgalis', 'Lentos sujungtos taip, kad galėtų plėstis, nesugadindamos rėmo.'], ['Naktinė spintelė', 'Apvalus stalviršis ir lenkta atrama. Aukštis derinamas prie čiužinio.']],
    check: 'Čiužinio matmenis ir laiptinės plotį, pro kurį reikės įnešti ilgąsias dalis.',
    span: 'g',
  },
  {
    slug: 'drabuzine', cat: 'spintos', title: 'Drabužinė su suolais',
    images: [['drabuzine-a1', 'Siaura drabužinė: iš abiejų pusių strypai su drabužiais, apačioje suolai, viršuje šviesos juostos', '50% 60%']],
    lead: 'Siauras kambarys, kuriame išnaudotos abi sienos. Dvi strypų eilės, viršuje dėžės, apačioje – suolai, ant kurių galima atsisėsti apsiauti batus.',
    purpose: 'Atskiras kambarys arba pertvara atitverta miegamojo dalis',
    materials: 'Faneruota plokštė, metalo rėmas, šviesos profiliai',
    build: [['Rėmas', 'Tamsus metalo karkasas laiko strypus ir lentynas, todėl nereikia šoninių sienelių.'], ['Suolas', 'Kartu yra ir stalčius batams ar patalynei.'], ['Šviesa', 'Juosta įleista į lentynos priekį ir šviečia į drabužius, o ne į akis.']],
    check: 'Praėjimo plotį: tarp suolų turi likti bent 80–90 cm.',
    span: 'h',
  },
  {
    slug: 'stalas-ir-suolas', cat: 'stalai', title: 'Stalas metalinėmis kojomis ir suolas',
    images: [['stalas-c1', 'Medinis stalas juodomis metalinėmis kojomis ir suolas senos statybos bute', '45% 70%']],
    lead: 'Medinis stalviršis ant juodų metalinių rėmų. Suolas iš vienos pusės sutaupo vietos: jį galima visą pastumti po stalu.',
    purpose: 'Erdvus valgomasis aukštomis lubomis',
    materials: 'Medienos masyvas, milteliniu būdu dažytas metalas',
    build: [['Kojos', 'Du metaliniai rėmai galuose. Vidurys lieka laisvas, todėl suolas palenda visu ilgiu.'], ['Tvirtinimas', 'Metalas prie medienos tvirtinamas pailgomis skylėmis, kad stalviršis galėtų judėti.'], ['Suolas', 'Trumpesnis už stalą tiek, kad tilptų tarp rėmų.']],
    check: 'Grindų lygumą: metaliniam rėmui reikia reguliuojamų padukų.',
    span: 'i',
  },
];

// Medienos rūšys. Nuotraukos: Achim Raschka, Wikimedia Commons, CC BY-SA 3.0 (apkirptos 4:5).
export const WOODS = [
  { id: 'azuolas', name: 'Ąžuolas', gen: 'ąžuolo', k: 1, tone: '#b98a55', img: 'mediena-azuolas',
    look: 'Ryškios tiesios rievės, radialiniame pjūvyje matomi šviesūs spinduliai.', work: 'Kietas ir sunkus. Tinka stalviršiams, laiptams, lovoms.', mind: 'Turi taninų: palikus šlapią geležinį daiktą, lieka tamsi dėmė.' },
  { id: 'uosis', name: 'Uosis', gen: 'uosio', k: 0.85, tone: '#d3b283', img: 'mediena-uosis',
    look: 'Šviesesnis už ąžuolą, su plačiomis banguotomis rievėmis.', work: 'Kietas ir lankstus. Tinka kėdėms, lenktoms detalėms, stalams.', mind: 'Šviesus tonas saulėje pagelsta greičiau nei ąžuolo.' },
  { id: 'riesutmedis', name: 'Riešutmedis', gen: 'riešutmedžio', k: 1.45, tone: '#6d4630', img: 'mediena-riesutmedis',
    look: 'Tamsiai rudas, raštas netolygus, kartais su violetiniu atspalviu.', work: 'Vidutinio kietumo, lengvai apdirbamas. Tinka stalviršiams ir fasadams.', mind: 'Laikui bėgant ne tamsėja, o šviesėja.' },
  { id: 'berzas', name: 'Beržas', gen: 'beržo', k: 0.7, tone: '#d9bd94', img: 'mediena-berzas',
    look: 'Lygus ir šviesus, rievės vos matomos.', work: 'Vidutinio kietumo. Tinka dažymui, stalčiams, lentynoms, fanerai.', mind: 'Minkštesnis už ąžuolą, todėl ant stalviršio greičiau atsiranda įlenkimų.' },
];

export const FINISHES = [
  { id: 'alyva', name: 'Alyva', add: 0, text: 'Įsigeria į medieną, paviršius lieka matinis ir jaučiama jo faktūra. Įbrėžimą galima nušlifuoti ir patepti tik toje vietoje. Reikia periodiškai atnaujinti.' },
  { id: 'lakas', name: 'Lakas', add: 90, text: 'Sudaro plėvelę ant paviršiaus, todėl skysčiai sunkiau įsigeria. Kasdien prižiūrėti paprasčiau, bet giliau įbrėžus dažniausiai tenka atnaujinti visą plokštumą.' },
];

export const BOARDS = [
  { id: 'masyvas', name: 'Medienos masyvas', what: 'Vientisos lentos arba suklijuotos lamelės. Per visą storį – ta pati mediena.', plus: 'Galima šlifuoti ir atnaujinti ne kartą, matoma tikra briauna.', minus: 'Keičiasi nuo drėgmės, todėl konstrukcijoje jam reikia palikti laisvumo.', use: 'Stalviršiai, kojos, lovų rėmai' },
  { id: 'lukstas', name: 'Faneruota plokštė', what: 'Plonas tikros medienos lukštas (faneruotė) ant MDF, medžio drožlių arba faneros pagrindo.', plus: 'Stabilus didelis plotas, raštą galima suderinti per visus fasadus.', minus: 'Lukštas plonas, todėl giliai šlifuoti jo negalima.', use: 'Spintų ir virtuvės fasadai, nugarėlės' },
  { id: 'fanera', name: 'Fanera', what: 'Kryžmai suklijuoti medienos sluoksniai. Briaunoje matomos juostelės.', plus: 'Tvirta ir lengvesnė, briauną galima palikti atvirą.', minus: 'Matoma sluoksniuota briauna patinka ne visiems.', use: 'Stalčiai, lentynos, vaikų baldai' },
  { id: 'mdf', name: 'MDF', what: 'Smulkaus medienos plaušo plokštė be rievių.', plus: 'Lygus paviršius dažymui, galima frezuoti profilius.', minus: 'Neatspari vandeniui, jei pažeistas dažų sluoksnis.', use: 'Dažyti fasadai ir durelės' },
  { id: 'mdp', name: 'Laminuota drožlių plokštė (MDP)', what: 'Medžio drožlių pagrindas su dekoratyvine danga. Medžio raštas – spausdintas.', plus: 'Mažiausia kaina, danga atspari kasdieniam valymui.', minus: 'Išdaužto krašto atnaujinti neįmanoma.', use: 'Korpusai, vidinės lentynos' },
];

export const STEPS = [
  ['Pokalbis', 'Papasakojate, ko reikia, ir atsiunčiate eskizą, nuotrauką arba apytikslius matmenis. Pasakome, ar tai įmanoma ir kas labiausiai lems kainą.', 'Jūs: nuotrauka ir apytiksliai matmenys'],
  ['Matavimas', 'Atvažiuojame ir išmatuojame vietą: sienas, kampus, grindų nuolydį, lizdus ir vamzdžius.', 'Jūs: technikos modeliai, jei jų reikės'],
  ['Projektas ir sąmata', 'Gaunate brėžinį su matmenimis, medžiagomis ir furnitūra bei sąmatą. Šiame etape viską dar galima keisti.', 'Jūs: patvirtinate brėžinį ir medžiagas'],
  ['Gamyba', 'Patvirtintą baldą gaminame dirbtuvėje. Jei medienos lentos labai skiriasi, stalviršio raštą suderiname su jumis.', 'Jūs: paruošiate vietą montavimui'],
  ['Montavimas', 'Atvežame, surenkame, pritaikome prie sienų ir sureguliuojame duris bei stalčius.', 'Jūs: patikrinate ir priimate darbą'],
];

export const FACTORS = [
  ['Matmenys', 'Didesnis plotas – daugiau medienos. Ilgesniems nei 240 cm stalviršiams reikia ilgų, atrinktų lentų.'],
  ['Medžiaga', 'Ta pati spinta iš laminuotos plokštės ir su masyvo fasadais kainuoja skirtingai, nors telpa tiek pat.'],
  ['Furnitūra', 'Stalčių bėgeliai, vyriai ir pakėlimo mechanizmai. Stalčius visada brangesnis už lentyną.'],
  ['Vieta', 'Nelygios sienos, nuožulnios lubos ir nišos reikalauja daugiau matavimo ir pritaikymo.'],
  ['Montavimas', 'Aukštas be lifto, technikos įrengimas ar senų baldų išvežimas į sąmatą įrašomi atskirai.'],
];

export const CARE = {
  alyva: ['Valykite drėgna, gerai išgręžta šluoste, tada nusausinkite.', 'Išsiliejusį vyną, kavą ar aliejų nuvalykite iš karto.', 'Kai paviršius atrodo sausas ir lašas nebesilaiko, patepkite priežiūros alyva. Dažniausiai to reikia kartą ar du per metus, o prie plautuvės dažniau.', 'Nedidelį įbrėžimą pašlifuokite smulkiu popieriumi išilgai rievių ir patepkite.'],
  lakas: ['Valykite drėgna šluoste su švelniu valikliu, be abrazyvo.', 'Karštus puodus dėkite ant padėklo: nuo karščio lake lieka baltos dėmės.', 'Nenaudokite tirpiklių ir melamino kempinių, nes jos braižo paviršių.', 'Jei lakas įbrėžtas iki medienos, vietą nusausinkite ir pasitarkite su dirbtuve.'],
  bendra: [['Drėgmė', 'Palaikykite 40–60 % patalpos drėgmę. Šildymo sezonu per sausame ore mediena traukiasi, gali atsirasti plyšelių.'], ['Saulė', 'Mediena nuo šviesos keičia toną. Pirmaisiais mėnesiais kartais perstumkite ant stalo gulinčius daiktus, kad neliktų jų žymių.'], ['Šiluma', 'Masyvo nestatykite prie pat radiatoriaus ar židinio.'], ['Vyriai ir bėgeliai', 'Durelės po kelių mėnesių gali šiek tiek nusileisti. Tai sureguliuojama atsuktuvu.']],
};

export const FAQ = [
  ['Ar jau dabar reikia tikslių matmenų?', 'Ne. Pakanka nuotraukos ir apytikslio pločio. Tiksliai išmatuojame atvykę, prieš braižydami projektą.'],
  ['Kiek laiko trunka gamyba?', 'Tai priklauso nuo baldo, medžiagų ir dirbtuvės užimtumo. Terminą patvirtiname kartu su sąmata, prieš jums apsisprendžiant.'],
  ['Nuo ko labiausiai priklauso kaina?', 'Nuo matmenų, medžiagos ir furnitūros. Stalčius visada brangesnis už lentyną, o masyvo fasadas – už laminuotą plokštę. <a class="lnk" href="kainos.html">Orientacinės kainos</a>'],
  ['Masyvas ar faneruota plokštė?', 'Stalviršiui dažniausiai tinka masyvas, nes jį galima šlifuoti ir atnaujinti. Dideliems lygiems fasadams geriau faneruota plokštė: ji mažiau keičiasi nuo drėgmės. <a class="lnk" href="mediena.html">Palyginti</a>'],
  ['Ar galima medieną pamatyti gyvai?', 'Taip, ir rekomenduojame, nes ekranas toną iškraipo. Paskambinkite prieš atvykdami, kad paruoštume pavyzdžius.'],
];
