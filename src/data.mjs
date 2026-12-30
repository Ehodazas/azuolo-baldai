// Visas svetainės turinys, kurį verslas keis dažniausiai. Pakeitus: npm run build
// Kontaktai ir kainos pavyzdiniai, projektai – iliustraciniai pavyzdžiai, o ne atlikti darbai.
// Techniniai skaičiai patikrinti 2026-12-30; šaltiniai: TEKSTU-AUDITAS.md, 6 dalis.

export const SITE = {
  name: 'Ąžuolo Baldai',
  phone: '+370 600 00000', phoneHref: '+37060000000', email: 'info@azuolobaldai.lt',
  address: 'Pramonės pr. 00, Kaunas', hours: 'I–V 8:00–17:00',
  // Galutinis adresas (kanoninėms nuorodoms ir sitemap)
  url: 'https://ehodazas.github.io/azuolo-baldai',
};

export const CATEGORIES = [
  {
    make: ['Virtuves', 'Virtuvės baldus, fasadus ir stalviršius'],
    top: ['virtuve-c1', 'Virtuvė medinėmis spintelėmis iki lubų, sala šviesiu stalviršiu', '50% 42%'],
    home: ['virtuve-c1', 'Virtuvė medinėmis spintelėmis iki lubų, sala šviesiu stalviršiu', '50% 42%'],
    id: 'virtuves', nav: 'Virtuvės', title: 'Virtuvės baldai pagal užsakymą', one: 'Virtuvė', seo: 'Virtuvės baldai pagal užsakymą',
    hero: 'virtuve-b1', pos: '50% 55%',
    lead: 'Projektuojame ir gaminame virtuvės baldus, atskirus fasadus, stalviršius ir salas. Išdėstymą deriname prie patalpos ir buitinės technikos.',
    desc: 'Virtuvės, fasadai, stalviršiai ir salos pagal patalpos matmenis. Pavyzdinės kainos ir projektų pavyzdžiai.',
    types: [['visa', 'Visi virtuvės baldai'], ['fasadai', 'Fasadai'], ['stalvirsis', 'Stalviršis'], ['sala', 'Virtuvės sala']],
    facts: [
      ['Buitinė technika', 'Orkaitės, šaldytuvo ir indaplovės modelius geriausia pasirinkti prieš projektavimą: nuo jų priklauso spintelių plotis ir vėdinimo tarpai.'],
      ['Stalviršio aukštis', 'Įprastas aukštis – apie 90 cm, bet jį verta pritaikyti pagal ūgį. Aukštį suderiname projektuodami.'],
      ['Tarpas iki virtuvės salos', 'Tarp virtuvės linijos ir salos palikite apie 105–120 cm, kad būtų patogu dirbti ir praeiti atidarius indaplovę.'],
      ['Medinis stalviršis', 'Prie plautuvės medieną reikia prižiūrėti dažniau. Jei to nenorite, medinį stalviršį rinkitės salai, o prie plautuvės – akmenį arba kompozitą.'],
    ],
    prices: [
      ['Virtuvė su LMDP fasadais', 'Kaina už vieną baldo ilgio metrą', 'nuo 650 €/m'],
      ['Virtuvė su dažyto MDF fasadais', 'Matiniai arba pusiau matiniai', 'nuo 980 €/m'],
      ['Virtuvė su ąžuolo masyvo fasadais', 'Alyva arba lakas', 'nuo 1 450 €/m'],
      ['Ąžuolo masyvo stalviršis', '40 mm storio', 'nuo 280 €/m'],
      ['Virtuvės sala', 'Su stalčiais ir atvira lentyna', 'nuo 1 900 €'],
    ],
  },
  {
    make: ['Spintas ir drabužines', 'Įmontuojamas ir stumdomųjų durų spintas, prieškambario baldus'],
    top: ['drabuzine-b1', 'Drabužinė su medinėmis lentynomis nuo grindų iki lubų abiejose pusėse', '40% 50%'],
    home: ['drabuzine-b1', 'Drabužinė su medinėmis lentynomis nuo grindų iki lubų abiejose pusėse', '40% 50%'],
    id: 'spintos', nav: 'Spintos ir drabužinės', title: 'Spintos ir drabužinės pagal užsakymą', one: 'Spinta', seo: 'Spintos ir drabužinės pagal užsakymą',
    hero: 'spinta-a1', pos: '60% 55%',
    lead: 'Gaminame įmontuojamas spintas, drabužines ir prieškambario baldus nišoms, palėpėms ir nestandartinio aukščio patalpoms.',
    desc: 'Įmontuojamos spintos, drabužinės ir prieškambario baldai nišoms, palėpėms ir kitoms nestandartinėms vietoms.',
    types: [['imontuota', 'Įmontuojama spinta'], ['stumdoma', 'Spinta stumdomomis durimis'], ['drabuzine', 'Drabužinė'], ['prieskambaris', 'Prieškambario baldai']],
    facts: [
      ['Gylis', 'Drabužiams ant pakabų reikia apie 60 cm gylio. Spinta stumdomomis durimis dėl bėgių paprastai būna 65–70 cm gylio.'],
      ['Varstomos ar stumdomos durys', 'Atidarius varstomas duris matyti visa spinta. Stumdomos patogesnės, kai prieš spintą lieka mažai vietos.'],
      ['Nelygios sienos', 'Sienos dažnai nėra visiškai statmenos. Todėl nišą matuojame keliuose aukščiuose, o tarpą uždengiame apdailos juosta.'],
      ['Vidaus išdėstymas', 'Įvertinkite, kiek drabužių kabinsite, o kiek laikysite sulankstytų. Pagal tai parenkame strypų, lentynų ir stalčių skaičių.'],
    ],
    prices: [
      ['Spinta stumdomomis durimis', 'Iki lubų', 'nuo 720 €/m'],
      ['Įmontuojama spinta varstomomis durimis', 'Faneruoti arba dažyti fasadai', 'nuo 890 €/m'],
      ['Drabužinė be durų', 'Strypai, lentynos, stalčiai', 'nuo 1 200 €'],
      ['Prieškambario baldai', 'Spinta, batų lentyna ir suolelis', 'nuo 780 €'],
    ],
  },
  {
    make: ['Stalus', 'Valgomojo, rašomuosius ir kavos stalus'],
    top: ['stalas-b3', 'Valgomojo stalas su kėdėmis, šalia komoda ir atvira lentyna', '50% 58%'],
    home: ['stalas-b3', 'Valgomojo stalas su kėdėmis, šalia komoda ir atvira lentyna', '50% 62%'],
    id: 'stalai', nav: 'Stalai', title: 'Stalai pagal užsakymą', one: 'Stalas', seo: 'Stalai pagal užsakymą',
    hero: 'stalas-a1', pos: '40% 60%',
    lead: 'Gaminame valgomojo, rašomuosius ir kavos stalus. Matmenis ir formą pritaikome patalpai ir žmonių skaičiui.',
    desc: 'Valgomojo, rašomieji ir kavos stalai pagal jūsų matmenis. Stalo konfigūratorius su pavyzdine kaina.',
    types: [['valgomojo', 'Valgomojo stalas'], ['istraukiamas', 'Ištraukiamas stalas'], ['kavos', 'Kavos staliukas'], ['rasomasis', 'Rašomasis stalas'], ['kedes', 'Kėdės'], ['suoliukas', 'Suolas']],
    facts: [
      ['Vieta prie stalo', 'Vienam žmogui reikia apie 60 cm stalo krašto. Prie 180 cm ilgio stalo, kurio kojos yra kampuose, patogiai susėda šeši žmonės.'],
      ['Tarpas iki sienos', 'Kad būtų patogu atsisėsti, nuo stalo krašto iki sienos palikite bent 80 cm. Jei už sėdinčiųjų reikia praeiti – apie 110 cm.'],
      ['Medienos plėtimasis', 'Masyvo stalviršis dėl drėgmės pokyčių šiek tiek plečiasi ir traukiasi. Todėl prie pagrindo jis tvirtinamas paliekant laisvumo.'],
      ['Aukštis', 'Įprastas valgomojo stalo aukštis – 72–76 cm. Jei kėdės su porankiais, patikrinkite, ar jie telpa po stalviršiu.'],
    ],
    prices: [
      ['Valgomojo stalas, ąžuolas, 180 × 90 cm', 'Medinės kojos, alyva', 'nuo 1 350 €'],
      ['Ištraukiamas valgomojo stalas', 'Ištraukus – iki 280 cm', 'nuo 1 890 €'],
      ['Rašomasis stalas', 'Su stalčiumi ir vieta kabeliams', 'nuo 690 €'],
      ['Kavos staliukas', 'Ąžuolas, uosis arba riešutmedis', 'nuo 420 €'],
      ['Suolas', 'Iki 200 cm ilgio', 'nuo 340 €'],
      ['Kėdė', 'Masyvo rėmas, minkšta sėdynė', 'nuo 260 €'],
    ],
  },
  {
    make: ['Svetainės baldus', 'Lentynas, TV baldus ir komodas'],
    top: ['komoda-a1', 'Šviesios medienos komoda rievėtomis durimis, ant jos lempa ir vaza', '50% 60%'],
    home: ['komoda-a1', 'Šviesios medienos komoda rievėtomis durimis, ant jos lempa ir vaza', '50% 60%'],
    id: 'lentynos', nav: 'Svetainės baldai', title: 'Svetainės baldai pagal užsakymą', one: 'Svetainės baldai', seo: 'Svetainės baldai pagal užsakymą',
    hero: 'lentyna-a1', pos: '50% 45%',
    lead: 'Gaminame lentynas, TV baldus, komodas ir indaujas pagal jūsų svetainės matmenis.',
    desc: 'Lentynos, TV baldai, komodos ir indaujos pagal svetainės matmenis. Patarimai dėl lentynų gylio ir apkrovos.',
    types: [['lentynos', 'Lentyna'], ['tv', 'TV baldas'], ['komoda', 'Komoda'], ['indauja', 'Indauja']],
    facts: [
      ['Lentynų apkrova', 'Vieno metro knygų eilė sveria apie 30–40 kg. Įprasta 18 mm storio LMDP lentyna su knygomis gali įlinkti jau nuo maždaug 65–70 cm ilgio, todėl ilgesnėms reikia storesnės plokštės arba atramos.'],
      ['Lentynų gylis', 'Daugumai knygų pakanka 25 cm, albumams ir indams – 30–35 cm.'],
      ['Laidai', 'TV balde iš anksto numatome angas laidams, vietą maršrutizatoriui ir tarpą technikai vėdintis.'],
      ['Tvirtinimas', 'Aukštus baldus būtina pritvirtinti prie sienos. Tvirtinimo būdas priklauso nuo sienos medžiagos.'],
    ],
    prices: [
      ['Lentyna ar TV baldas', 'Priklauso nuo pločio, aukščio ir uždarų dalių', 'pagal sąmatą'],
      ['Komoda', '4–6 stalčiai', 'nuo 890 €'],
      ['Kavos staliukas', 'Ąžuolas, uosis arba riešutmedis', 'nuo 420 €'],
    ],
  },
  {
    make: ['Miegamojo baldus', 'Lovas, naktines spinteles ir komodas'],
    top: ['lova-c1', 'Medinės lovos galvūgalis ir naktinė spintelė su lempa saulėtame miegamajame', '40% 45%'],
    home: ['lova-c1', 'Medinės lovos galvūgalis ir naktinė spintelė su lempa saulėtame miegamajame', '40% 45%'],
    id: 'lovos', nav: 'Miegamojo baldai', title: 'Miegamojo baldai pagal užsakymą', one: 'Miegamojo baldai', seo: 'Miegamojo baldai pagal užsakymą',
    hero: 'lova-a1', pos: '50% 60%',
    lead: 'Gaminame lovas, naktines spinteles ir komodas iš tos pačios medienos.',
    desc: 'Lovos, naktinės spintelės ir komodos pagal individualius matmenis. Pavyzdinės kainos ir patarimai.',
    types: [['lova', 'Lova'], ['lova-deze', 'Lova su patalynės dėže'], ['naktine', 'Naktinė spintelė'], ['komoda', 'Komoda']],
    facts: [
      ['Čiužinio matmenys', 'Lovos rėmą projektuojame pagal turimą arba pasirinktą čiužinį. Svarbus ne tik jo plotis ir ilgis, bet ir storis.'],
      ['Lovos aukštis', 'Įvertinkite bendrą rėmo ir čiužinio aukštį: turi būti patogu atsisėsti ir atsistoti.'],
      ['Čiužinio vėdinimas', 'Lentjuostės arba grotelės leidžia čiužiniui vėdintis. Lovoje su patalynės dėže tam reikia vėdinimo angų.'],
      ['Surinkimas', 'Lovą pristatome dalimis ir surenkame vietoje. Jungtis parenkame taip, kad prireikus ją būtų galima išardyti.'],
    ],
    prices: [
      ['Lova 160 × 200 cm, ąžuolo masyvas', 'Su grotelėmis, be čiužinio', 'nuo 1 490 €'],
      ['Lova su patalynės dėže', 'Pakeliamas pagrindas', 'nuo 1 790 €'],
      ['Naktinė spintelė', 'Stalčius ir atvira lentyna', 'nuo 320 €'],
      ['Komoda', '4–6 stalčiai', 'nuo 890 €'],
    ],
  },
];

// Projektų PAVYZDŽIAI (Unsplash). Medžiagos ir konstrukcija – galimas sprendimas, o ne nuotraukoje matomo baldo duomenys.
export const PROJECTS = [
  {
    slug: 'istraukiamas-stalas', cat: 'stalai', title: 'Ištraukiamas valgomojo stalas',
    images: [['stalas-a1', 'Medinis ištraukiamas stalas su šešiomis kėdėmis, matoma stalviršio sandūra', '40% 60%'], ['stalas-a3', 'Stalo kampas iš arti: nusklembtas stalviršio kraštas ir kvadratinė koja', '40% 60%'], ['stalas-a2', 'Visas stalas su kėdėmis ir komoda prie sienos', '50% 70%']],
    lead: 'Stalas šešiems, kurį prireikus galima pailginti. Tinka valgomajam, kuriame kartais susirenka daugiau žmonių.',
    purpose: 'Valgomasis', materials: 'Medienos masyvas, minkštos kėdžių sėdynės',
    build: [['Stalviršis', 'Dvi dalys, tarp kurių įdedama pailginimo plokštė. Rievės abiejose dalyse eina ta pačia kryptimi.'], ['Kojos', 'Kvadratinės, stalo kampuose. Su rėmu gali būti sujungtos dygio ir lizdo jungtimi.'], ['Briauna', 'Nusklembta apatinė briauna: stalviršis atrodo plonesnis, nors jo storis nesumažintas.']],
    check: 'Ištraukto stalo ilgį, tarpą iki kitų baldų ir vietą pailginimo plokštei laikyti.',
  },
  {
    slug: 'virtuve-su-sala', cat: 'virtuves', title: 'Virtuvė su sala ir šviesiais fasadais',
    images: [['virtuve-a1', 'Virtuvė su šviesiais medžio rašto fasadais, juodu salos stalviršiu ir apšviestu cokoliu', '50% 60%'], ['virtuve-a2', 'Ta pati virtuvė nuo salos pusės: platus langas ir apatinės spintelės po juo', '50% 60%']],
    lead: 'Lygūs šviesūs fasadai, tamsus salos stalviršis ir apšviestas cokolis. Po langu – tik apatinės spintelės.',
    purpose: 'Virtuvė, sujungta su valgomuoju', materials: 'Faneruoti arba LMDP fasadai medžio raštu, akmens arba kompozito stalviršis',
    build: [['Fasadai', 'Medžio raštas parenkamas vertikaliai, kad stalčių ir durelių rievės sutaptų.'], ['Cokolis', 'Įgilintas, su LED juosta. Elektros laidus reikia nutiesti prieš klojant grindis.'], ['Sala', 'Vienoje pusėje – indaplovė ir stalčiai, kitoje – vieta kėdėms.']],
    check: 'Palangių aukštį, gartraukio ortakio vietą, elektros ir vandentiekio įvadus salai.',
  },
  {
    slug: 'arkine-lentyna', cat: 'lentynos', title: 'Įmontuota arkinė lentyna',
    images: [['lentyna-a1', 'Į sieną įmontuota arkinė lentyna su medine nugarėle, apačioje – šviesiai pilkos spintelės', '50% 45%']],
    lead: 'Atviros lentynos viršuje ir uždaros spintelės apačioje, įmontuotos į sienos nišą.',
    purpose: 'Svetainė arba valgomasis', materials: 'Faneruota plokštė, dažyto MDF durelės',
    build: [['Arka', 'Lankas pjaunamas pagal nišos šabloną, nes tinkuota arka retai būna visiškai tiksli.'], ['Vidurinė atrama', 'Dalija lentynas pusiau, todėl jos mažiau linksta.'], ['Medžiagos', 'Viduje – faneruotė, išorėje – dažytas MDF.']],
    check: 'Nišos gylį, sienos konstrukciją ir elektros įvadą šviestuvui.',
  },
  {
    slug: 'spinta-ilgomis-rankenomis', cat: 'spintos', title: 'Spinta varstomomis durimis',
    images: [['spinta-a1', 'Šviesi aukšta spinta su vertikaliu medžio raštu ir ilgomis juodomis rankenomis', '60% 55%']],
    lead: 'Aukšta spinta lygiais medžio rašto fasadais ir ilgomis juodomis rankenomis.',
    purpose: 'Miegamasis arba koridorius', materials: 'Faneruota plokštė arba LMDP medžio raštu, metalinės rankenos',
    build: [['Fasadai', 'Aukštos durys be horizontalių sandūrų. Kad nesikraipytų, jose gali būti montuojami ištiesinimo profiliai.'], ['Lankstai', 'Jų skaičius priklauso nuo durų aukščio, pločio ir svorio.'], ['Viršus', 'Tarp spintos ir lubų paliekamas tarpas arba jis uždengiamas apdailos juosta.']],
    check: 'Lubų aukštį keliose vietose, karnizo išsikišimą ir grindų lygumą.',
  },
  {
    slug: 'stalas-istrizomis-kojomis', cat: 'stalai', title: 'Valgomojo baldų komplektas',
    images: [['stalas-b1', 'Stalas šviesiu stalviršiu ir įstrižomis medinėmis kojomis, aplink – pilkos kėdės', '55% 45%'], ['stalas-b2', 'Įstriža stalo koja ir kėdės šonas iš arti', '60% 50%'], ['stalas-b3', 'Valgomojo komplektas: stalas, komoda ir atvira lentyna', '40% 60%']],
    lead: 'Stalas įstrižomis kojomis, komoda ir lentyna iš tos pačios medienos.',
    purpose: 'Valgomasis', materials: 'Medienos masyvas, šviesus stalviršis, audinys kėdėms',
    build: [['Kojos', 'Pakrypusios į vidų. Tokiam sujungimui reikia tvirtesnės konstrukcijos nei tiesioms kojoms.'], ['Stalviršis', 'Išsikiša už kojų, todėl patogu sėdėti ir stalo galuose.'], ['Komplektas', 'Visų baldų mediena atrenkama kartu, kad sutaptų atspalvis.']],
    check: 'Atstumą tarp kojų, komodos gylį ir vietą praeiti.',
  },
  {
    slug: 'virtuve-su-stiklu', cat: 'virtuves', title: 'Tamsi virtuvė su vitrinomis',
    images: [['virtuve-b1', 'Tamsaus medžio rašto virtuvė su apšviestomis stiklinėmis vitrinomis ir marmuro rašto sienele', '50% 14%']],
    lead: 'Tamsūs medžio rašto fasadai ir apšviestos stiklinės vitrinos virš darbo vietos.',
    purpose: 'Virtuvė vienoje sienoje', materials: 'LMDP medžio raštu arba faneruoti fasadai, metalo rėmai, stiklas',
    build: [['Vitrinos', 'Plonas metalo rėmas su stiklu. Stiklinės lentynos praleidžia šviesą žemyn.'], ['Apšvietimas', 'Šviestuvai įleidžiami į spintelės viršų, laidai paslepiami už nugarėlės.'], ['Stalviršis', 'Šviesus stalviršis atskiria tamsias viršutines ir apatines spinteles.']],
    check: 'Sienos tvirtumą viršutinėms spintelėms ir elektros lizdų vietas.',
  },
  {
    slug: 'lova-azuolo-remu', cat: 'lovos', title: 'Medinė lova ir naktinė spintelė',
    images: [['lova-a1', 'Lova šviesios medienos rėmu, šalia – apvali medinė naktinė spintelė', '50% 60%'], ['lova-a2', 'Ta pati lova iš priekio: žemas galvūgalis ir matomos rėmo kojos', '45% 50%']],
    lead: 'Šviesios medienos lova su žemu galvūgaliu ir apvalia naktine spintele.',
    purpose: 'Miegamasis', materials: 'Medienos masyvas, alyva',
    build: [['Rėmas', 'Šoninės dalys prie kojų tvirtinamos išardomomis jungtimis.'], ['Galvūgalis', 'Masyvo lentos tvirtinamos paliekant vietos medienai plėstis.'], ['Naktinė spintelė', 'Aukštis derinamas prie čiužinio viršaus.']],
    check: 'Čiužinio matmenis, taip pat laiptinės ir durų plotį, kad būtų galima įnešti lovos dalis.',
  },
  {
    slug: 'drabuzine', cat: 'spintos', title: 'Atvira drabužinė',
    images: [['drabuzine-a1', 'Siaura drabužinė: iš abiejų pusių strypai su drabužiais, apačioje suolai, viršuje šviesos juostos', '50% 60%']],
    lead: 'Abiejose pusėse – po dvi strypų eiles, apačioje – suolai, lentynose – apšvietimas.',
    purpose: 'Atskiras kambarys arba atskirta miegamojo dalis', materials: 'Faneruota plokštė arba LMDP, metalo rėmas, LED profiliai',
    build: [['Karkasas', 'Metalo karkasas laiko strypus ir lentynas, todėl nereikia šoninių sienelių.'], ['Suolai', 'Juose gali būti stalčiai batams ar patalynei.'], ['Apšvietimas', 'LED juosta įleidžiama į lentynos priekį.']],
    check: 'Praėjimo plotį: tarp suolų palikite apie 90 cm.',
  },
  {
    slug: 'stalas-ir-suolas', cat: 'stalai', title: 'Stalas metalinėmis kojomis ir suolas',
    images: [['stalas-c1', 'Medinis stalas juodomis metalinėmis kojomis ir suolas senos statybos bute', '45% 70%']],
    lead: 'Medinis stalviršis, juodos metalinės kojos ir suolas, kurį galima pastumti po stalu.',
    purpose: 'Valgomasis', materials: 'Medienos masyvas, milteliniu būdu dažytas metalas',
    build: [['Kojos', 'Du metaliniai rėmai stalo galuose, todėl vidurys lieka laisvas.'], ['Tvirtinimas', 'Kojos prie stalviršio tvirtinamos pailgose kiaurymėse, kad mediena galėtų plėstis.'], ['Suolas', 'Trumpesnis už stalą tiek, kad tilptų tarp kojų.']],
    check: 'Grindų lygumą ir suolo ilgį. Metalinėms kojoms tinka reguliuojami padukai.',
  },
];

// Medienos nuotraukos: Achim Raschka, Wikimedia Commons, CC BY-SA 3.0 (apkirptos 4:5).
export const WOODS = [
  { id: 'azuolas', name: 'Ąžuolas', k: 1, img: 'mediena-azuolas', look: 'Šiltas rusvas tonas, aiškiai matomos rievės.', work: 'Kieta ir tvirta mediena. Tinka stalviršiams, lovoms, fasadams.', mind: 'Drėgnas plienas ar ketus gali palikti tamsių dėmių.' },
  { id: 'uosis', name: 'Uosis', k: 0.85, img: 'mediena-uosis', look: 'Šviesus, neutralaus atspalvio, rievės aiškios.', work: 'Kieta ir tampri mediena. Tinka kėdėms, stalams, lenktoms detalėms.', mind: 'Kaip ir kita mediena, nuo šviesos ilgainiui keičia atspalvį.' },
  { id: 'riesutmedis', name: 'Riešutmedis', k: 1.45, img: 'mediena-riesutmedis', look: 'Tamsiai rudas, raštas įvairus.', work: 'Vidutinio kietumo mediena. Tinka stalviršiams ir fasadams.', mind: 'Nuo šviesos ilgainiui šviesėja.' },
  { id: 'berzas', name: 'Beržas', k: 0.7, img: 'mediena-berzas', look: 'Šviesus, raštas švelnus ir tolygus.', work: 'Tinka lentynoms ir stalčiams, iš jo gaminama fanera.', mind: 'Neatsparus drėgmei, todėl drėgnoms vietoms netinka be apsauginės dangos.' },
];

export const FINISHES = [
  { id: 'alyva', name: 'Alyva', add: 0, text: 'Įsigeria į medieną, todėl jaučiama jos faktūra. Įbrėžimus dažniausiai galima pataisyti vietoje, bet alyvą reikia periodiškai atnaujinti.' },
  { id: 'lakas', name: 'Lakas', add: 90, text: 'Sudaro apsauginį sluoksnį, kuris gali būti matinis arba blizgus. Kasdienė priežiūra paprastesnė, bet gilesnį įbrėžimą taisyti sudėtingiau.' },
];

export const BOARDS = [
  { id: 'masyvas', name: 'Medienos masyvas', what: 'Vientisos arba suklijuotos medienos lentos, vienodos per visą storį.', plus: 'Paviršių galima ne kartą šlifuoti ir atnaujinti.', minus: 'Plečiasi ir traukiasi keičiantis drėgmei.', use: 'Stalviršiai, kojos, lovų rėmai' },
  { id: 'lukstas', name: 'Faneruota plokštė', what: 'Plonas tikros medienos lukštas (faneruotė) ant MDF, drožlių plokštės arba faneros.', plus: 'Mažiau keičia matmenis nei masyvas, tinka dideliems fasadams.', minus: 'Lukštas plonas, todėl šlifuoti galima tik atsargiai.', use: 'Spintų ir virtuvės fasadai, lentynos' },
  { id: 'fanera', name: 'Fanera', what: 'Kryžmai suklijuoti ploni medienos sluoksniai, matomi briaunoje.', plus: 'Tvirta, gerai laiko varžtus.', minus: 'Matoma sluoksniuota briauna.', use: 'Stalčiai, lentynos, korpusai' },
  { id: 'mdf', name: 'MDF', what: 'Presuota smulkaus medienos plaušo plokštė be rievių.', plus: 'Lygus paviršius dažymui, galima frezuoti profilius.', minus: 'Pažeidus dangą, nuo vandens brinksta.', use: 'Dažyti fasadai ir durelės' },
  { id: 'mdp', name: 'LMDP', what: 'Laminuota medžio drožlių plokštė su dekoratyvine danga, dažnai medžio rašto.', plus: 'Ekonomiška, danga atspari kasdieniam valymui.', minus: 'Pažeistą kraštą ar dangą sunku pataisyti.', use: 'Korpusai, lentynos, fasadai' },
];

export const STEPS = [
  ['Konsultacija', 'Aptariame poreikius, medžiagas ir biudžetą.'],
  ['Matavimas', 'Išmatuojame patalpą, patikriname sienas, grindis, elektros ir vandentiekio įvadus.'],
  ['Projektavimas', 'Parengiame brėžinius ir sąmatą. Prieš gamybą juos suderiname su jumis.'],
  ['Gamyba', 'Gaminame pagal jūsų patvirtintą projektą.'],
  ['Montavimas', 'Pristatome, sumontuojame ir sureguliuojame baldus.'],
];

export const PREPARE = [
  ['Patalpos nuotraukos', 'Bendras vaizdas ir vieta, kurioje stovės baldas.'],
  ['Apytiksliai matmenys', 'Plotis, aukštis ir gylis. Virtuvei – ir buitinės technikos modeliai.'],
  ['Patinkančių baldų pavyzdžiai', 'Nuotraukos arba nuorodos.'],
  ['Pageidaujamas terminas', 'Kada norėtumėte turėti baldus.'],
];

export const FACTORS = [
  ['Matmenys', 'Didesniam baldui reikia daugiau medžiagų ir darbo.'],
  ['Medžiagos', 'LMDP paprastai pigesnė, faneruotė ir masyvas – brangesni.'],
  ['Furnitūra', 'Kainą didina stalčiai, pakėlimo mechanizmai ir aukštesnės klasės furnitūra.'],
  ['Patalpa', 'Nelygioms sienoms, nišoms ir nuožulnioms luboms reikia daugiau pritaikymo.'],
  ['Montavimas', 'Papildomi darbai, pvz., buitinės technikos prijungimas, sąmatoje nurodomi atskirai.'],
];

export const CARE = {
  alyva: ['Valykite drėgna, gerai išgręžta šluoste, tada nusausinkite.', 'Išsiliejusį vyną, kavą ar aliejų nuvalykite iš karto.', 'Kai paviršius tampa sausas, atnaujinkite jį medienai skirta alyva. Kaip dažnai tai daryti, nurodo alyvos gamintojas.', 'Nedidelį įbrėžimą pašlifuokite smulkiu švitriniu popieriumi išilgai rievių ir patepkite alyva.', 'Alyva suvilgytas šluostes išskleiskite ir išdžiovinkite lauke: suglamžytos jos gali savaime užsidegti.'],
  lakas: ['Valykite drėgna šluoste su švelniu valikliu be abrazyvinių dalelių.', 'Karštus puodus dėkite ant padėklo: karštis gali palikti žymių.', 'Nenaudokite tirpiklių, abrazyvinių ir melamino kempinių: jie gali pažeisti paviršių.', 'Jei įbrėžimas siekia medieną, saugokite vietą nuo drėgmės ir pasitarkite su dirbtuve.'],
  bendra: [['Drėgmė', 'Mediniams baldams tinkamiausia 40–60 % patalpos drėgmė. Per sausame ore mediena traukiasi, gali atsirasti plyšelių.'], ['Šviesa', 'Nuo šviesos mediena keičia atspalvį. Pirmaisiais mėnesiais nepalikite daiktų ilgai toje pačioje stalo vietoje.'], ['Šiluma', 'Nestatykite medinių baldų prie pat radiatoriaus ar židinio.'], ['Durelės', 'Ilgainiui durelės gali šiek tiek nusileisti. Dažniausiai jas galima sureguliuoti lankstais.']],
};

export const FAQ = [
  ['Kiek trunka baldų gamyba?', 'Terminas priklauso nuo baldo sudėtingumo ir medžiagų. Jį nurodome kartu su sąmata.'],
  ['Nuo ko priklauso kaina?', 'Nuo baldo dydžio, medžiagų, furnitūros ir montavimo sudėtingumo. <a class="lnk" href="kainos.html">Pavyzdinės kainos</a>'],
  ['Ar reikia tikslių matmenų?', 'Pirmai konsultacijai pakanka apytikslių. Tiksliai išmatuojame prieš projektavimą.'],
];

// „Apie mus“. Viskas, kas pažymėta demo: true, yra PAVYZDYS: pritaikant svetainę įmonei keiskite reikšmę ir ištrinkite „demo“.
// Kol yra bent vienas demo rodiklis, svetainė pati rodo pastabą „Skaičiai pavyzdiniai“.
export const ABOUT = {
  lead: '„Ąžuolo Baldai“ – individualių baldų gamybos įmonė Kaune. Projektuojame, gaminame ir montuojame baldus pagal jūsų patalpos matmenis ir poreikius.',
  text: ['Gaminame virtuves, spintas ir drabužines, stalus, svetainės ir miegamojo baldus.', 'Pagal matmenis pagamintas baldas leidžia išnaudoti nišą, palėpę ar kitą vietą, kurioje standartiniai baldai netelpa. Medžiagas, furnitūrą ir vidaus išdėstymą pasirenkate patys.'],
  home: '„Ąžuolo Baldai“ – individualių baldų gamybos įmonė Kaune. Baldus projektuojame, gaminame ir montuojame patys, todėl dėl matmenų, kainos ir montavimo kreipiatės į vieną vietą. Dirbame su privačiais klientais, interjero dizaineriais ir verslu.',
  stats: [
    { n: 12, plus: true, label: 'metų patirties', demo: true, home: true },
    { n: 350, plus: true, label: 'įgyvendintų projektų', demo: true, home: true },
    { n: 8, label: 'komandos nariai', demo: true, home: true },
    { n: 5, label: 'baldų kategorijos' },
  ],
  work: [
    ['Matavimas ir projektavimas', 'Išmatuojame patalpą, parengiame brėžinius ir suderiname juos su jumis.'],
    ['Medžiagų parinkimas', 'Padedame išsirinkti medieną, plokštes ir furnitūrą pagal baldo paskirtį ir biudžetą.'],
    ['Gamyba', 'Pjauname ir frezuojame detales, surenkame baldus pagal patvirtintą projektą.'],
    ['Apdaila', 'Šlifuojame paviršius ir padengiame juos alyva, laku arba dažais.'],
    ['Pristatymas ir montavimas', 'Atvežame baldus, sumontuojame ir sureguliuojame dureles ir stalčius.'],
  ],
  team: 'Prie užsakymo dirba klientų konsultantas, baldų projektuotojas, staliai ir montuotojai. Už matavimą, gamybą ir montavimą atsako ta pati įmonė.',
  // Kas turi būti sutartyje. Konkrečias sąlygas (trukmę, dalis, terminus) įrašo įmonė – čia jos sąmoningai neišgalvotos.
  terms: [
    ['Kaina ir mokėjimas', 'Galutinė kaina, avansas ir likusios sumos mokėjimo tvarka.'],
    ['Terminas', 'Gamybos trukmė ir montavimo data.'],
    ['Medžiagos', 'Mediena, plokštės, apdaila ir furnitūra pagal suderintą projektą.'],
    ['Garantija', 'Garantijos trukmė ir kaip šalinami trūkumai.'],
  ],
  clients: [
    ['namas', 'Privatiems klientams', 'Baldai butams, namams ir sodyboms.'],
    ['dizainas', 'Interjero dizaineriams', 'Gamyba pagal parengtus interjero projektus ir brėžinius.'],
    ['verslas', 'Verslui', 'Baldai biurams, parduotuvėms ir kavinėms.'],
    ['statyba', 'Statybų ir įrengimo įmonėms', 'Baldai naujai įrengiamiems butams ir namams.'],
  ],
};
