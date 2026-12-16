// ═══════════════════════════════════════════════════════════════
// Menu „Obiad do biura” - Talerzyki i Słoiki
// Wspólny plik: używa go strona (przeglądarka) i funkcja zamówień
// (serwer liczy cenę jeszcze raz z tego pliku, więc ceny są tylko tutaj).
// Ceny w groszach: 3400 = 34,00 zł.
// Źródło: Canva „strona www obiad i specjały”, stan na 20.11.2026.
// ═══════════════════════════════════════════════════════════════

// Miejsca dostawy NIE są zapisane w kodzie (jest publiczny).
// Lista miejsc i tajne kody linków są w Google Tabeli, arkusz „Miejsca”.
// Typ „piętra” → piętro, pokój, telefon i wybór godziny; typ „imię” → tylko imię, dowóz jak najszybciej.
export const ASAP = 'jak najszybciej';

export const DODATKI = [
  'Ziemniaki z koperkiem',
  'Ryż biały',
  'Kasza bulgur',
  'Kasza gryczana niepalona',
  'Kasza kus kus',
];

export const SUROWKI = [
  'Buraczki z cebulką',
  'Mizeria',
  'Kapusta kiszona',
  'Ogórki kiszone',
  'Sałatka ze świeżych warzyw z winegretem',
  'Biała kapusta z marchewką',
];

// Ile można wybrać w cenie dania
export const LIMIT_DODATKI = 1;
export const LIMIT_SUROWKI = 2;
// Pół porcji: −30% od ceny podstawowej
// Cenę pół porcji zaokrąglamy do pełnych złotych (23,50 → 24 zł, 23,40 → 23 zł).
// Na razie pół porcji można wziąć z KAŻDEGO dania (także specjałów).
export const POL_PORCJI_RABAT = 0.30;

// Wszystko wydajemy w opakowaniach: +2 zł do każdej sztuki, jak na Pyszne (16.12.2026).
export const OPAKOWANIE = 200;
// Tych dań nie dzielimy na pół porcji (16.12.2026)
export const BEZ_POLOWKI = /schabow|panierowan/i;

// Kategorie stałego menu. Specjały dnia przychodzą osobno (panel kuchni).
// sides: true  → klient wybiera dodatek i surówki (w cenie)
// half:  true  → można zamówić pół porcji
// variants: wybór wariantu (pierwszy = domyślny), delta = dopłata w groszach
// extras:   dopłaty do zaznaczenia
export const CATEGORIES = [
  {
    id: 'obiady', name: 'Dania mięsne', note: 'Dodatek i surówki w cenie. Wybierasz, jakie lubisz',
    items: [
      { id: 'kotlety-mielone', name: 'Kotlety mielone', price: 3400, sides: true, half: true, img: 'kotlety-mielone-z-karkowki.webp',
        desc: 'Soczyste kotlety mielone (2 szt.)',
        variants: { label: 'Mięso', options: [{ name: 'Z karkówki' }, { name: 'Z kurczaka' }] } },
      { id: 'bitka', name: 'Bitka w sosie', price: 3400, sides: true, half: true, img: 'bitka-z-karkowki-w-sosie.webp',
        desc: 'Bitki wieprzowe w sosie pieczeniowym' },
      { id: 'golabki', name: 'Gołąbki z sosem pomidorowym', price: 3600, sides: true, half: true,
        desc: 'Farsz z karkówki z ryżem (2 szt.) w liściach młodej kapusty' },
      { id: 'filet-grill', name: 'Filet drobiowy grill', price: 3600, sides: true, half: true,
        desc: 'Filet drobiowy grillowany',
        variants: { label: 'Sos', options: [{ name: 'Sos grzybowy' }, { name: 'Ze szpinakiem' }] } },
      { id: 'panierowany', name: 'Filet panierowany', price: 3800, sides: true, half: true, img: 'filet-z-kurczaka-panierowany.webp',
        desc: 'Pierś z kurczaka panierowana w bułce tartej' },
      { id: 'schabowy', name: 'Schabowy', price: 3800, sides: true, half: true,
        desc: 'Schab wieprzowy panierowany, smażony na smalcu' },
      { id: 'klopsiki', name: 'Klopsiki drobiowo-cukiniowe', price: 3600, sides: true, half: true, img: 'klopsiki-z-ziemniakami.webp',
        desc: 'Ze świeżo zmielonego fileta z kurczaka z tartą cukinią, w delikatnym sosie koperkowym' },
    ],
  },
  {
    id: 'salatki', name: 'Sałatki', note: 'Do sałatek chrupiący paluch',
    items: [
      { id: 'kurczak-klasyk', name: 'Kurczak klasyk', price: 3400, img: 'salatka-kurczak.webp',
        desc: 'Grillowany kurczak na miksie sałat z warzywami, sos winegret i jogurtowo-ziołowy' },
      { id: 'fit-gyros', name: 'Fit Gyros', price: 3400,
        desc: 'Grillowany kurczak, mix sałat, warzywa, gorący ryż, lekki sos gyros i winegret' },
      { id: 'halloumi', name: 'Hallo halloumi', price: 3400,
        desc: 'Ser halloumi z sezonowymi owocami i warzywami, dressing żurawinowy' },
    ],
  },
  {
    id: 'makarony', name: 'Makarony',
    items: [
      { id: 'zielony', name: 'Zielony', price: 3200,
        desc: 'Makaron w sosie szpinakowym',
        variants: { label: 'Z czym', options: [{ name: 'Z grillowanym kurczakiem' }, { name: 'Z fetą' }] } },
      { id: 'bezowy', name: 'Beżowy', price: 3200,
        desc: 'Makaron w sosie śmietanowo-grzybowym',
        variants: { label: 'Wersja', options: [{ name: 'Klasyczny' }, { name: 'Z grillowanym kurczakiem', delta: 400 }] } },
      { id: 'bolognese', name: 'Spaghetti bolognese', price: 3000,
        desc: 'Sos pomidorowy z mielonym mięsem z karkówki, parmezan' },
    ],
  },
  {
    id: 'pierogi', name: 'Pierogowo', note: '7 szt. pierogów naszego wyrobu',
    items: [
      { id: 'ruskie', name: 'Pierogi ruskie', price: 3200,
        desc: 'Farsz ziemniaczano-serowy, okrasa z cebulki i kwaśna śmietana',
        extras: [{ id: 'salatka', name: 'Sałatka ze świeżych warzyw z winegretem', price: 500 }] },
      { id: 'z-miesem', name: 'Pierogi z mięsem', price: 3400,
        desc: 'Farsz mięsny, okrasa z cebulki i kwaśna śmietana',
        extras: [{ id: 'salatka', name: 'Sałatka ze świeżych warzyw z winegretem', price: 500 }] },
    ],
  },
  {
    id: 'nalesniki', name: 'Naleśniki wytrawne', note: '2 szt. z sałatką z winegretem i sosem ziołowym',
    items: [
      { id: 'nal-zielone', name: 'Naleśniki zielone', price: 3200,
        desc: 'Zielone naleśniki ze smażonym szpinakiem',
        variants: { label: 'Z czym', options: [{ name: 'Z grillowanym kurczakiem' }, { name: 'Z fetą' }] } },
      { id: 'nal-kolorowe', name: 'Naleśniki kolorowe', price: 3200,
        desc: 'Zielone naleśniki z warzywami' },
    ],
  },
  {
    id: 'slodkie', name: 'Na słodko i ciasta',
    items: [
      { id: 'nal-owoce', name: 'Naleśniki na słodko', price: 2200, img: 'nalesniki-z-twarogiem.webp',
        desc: '2 szt. z owocami i polewą',
        variants: { label: 'Nadzienie', options: [{ name: 'Z twarogiem' }, { name: 'Z czekoladą' }, { name: 'Z prażonym jabłkiem' }, { name: 'Z dżemem truskawkowym' }] } },
      { id: 'nal-orzech', name: 'Naleśniki orzechowe', price: 2400,
        desc: '2 szt. z masłem orzechowym, prażonym jabłkiem i polewą czekoladową' },
      { id: 'ciasto-dnia', name: 'Ciasto dnia', price: 1600, desc: 'Domowe wypieki. Zapytamy, co dziś jest' },
      { id: 'sernik-keto', name: 'Sernik keto', price: 1800, desc: 'Bez cukru i pszenicy, z liofilizowanymi malinami' },
      { id: 'ciastko', name: 'Ciastko', price: 700, desc: 'Kruche maślane ciastko z dodatkami' },
    ],
  },
];

// Pół porcji - wszystkie dania poza BEZ_POLOWKI
for (const c of CATEGORIES) for (const it of c.items) it.half = !BEZ_POLOWKI.test(it.name);

// ═══ Fit menu dla studia jogi (profil joga). Siłownia ma od 04.12.2026 FLEX_CATEGORIES niżej ═══
// Tylko te 4 dania. Wartości odżywcze SZACUNKOWE (tabele składu żywności, gramatury od kuchni).
// kcal, b = białko, t = tłuszcz, w = węglowodany, fib = błonnik (g); g = waga porcji (g).
// Na siłowni dodatki mają też makaron. Ceny: TYMCZASOWE (do potwierdzenia przez właściciela).
export const DODATEK_MAKARON = 'Makaron';
export const DODATKI_ALL = [...DODATKI, DODATEK_MAKARON];

export const GYM_CATEGORIES = [
  {
    id: 'fit', name: 'Fit menu', note: 'Policzone makro. Białko robi robotę',
    items: [
      { id: 'gym-makaron-szpinak', name: 'Makaron ze szpinakiem i grillowanym filetem', price: 3200, gym: true,
        desc: 'Makaron 270 g, grillowany filet z kurczaka 175 g (waga surowego), szpinak 80 g, śmietankowy sos 100 g',
        macro: { g: 625, kcal: 747, b: 57, t: 23, w: 77, fib: 7 } },
      { id: 'gym-fit-gyros', name: 'Fit Gyros', price: 3400, gym: true,
        desc: 'Grillowany kurczak, mix sałat, warzywa, gorący ryż, lekki sos gyros i winegret',
        macro: { g: 535, kcal: 706, b: 53, t: 37, w: 32, fib: 4 } },
      { id: 'gym-klopsiki', name: 'Klopsiki drobiowo-cukiniowe w sosie koperkowym', price: 3600, sides: true, gym: true,
        desc: 'Klopsiki z 160 g fileta z kurczaka i cukinii, sos koperkowy na śmietance 80 g, surówka 80 g. Dodatek wybierasz sam',
        macro: { g: 330, kcal: 353, b: 39, t: 16, w: 10, fib: 2, noSide: true } },
      { id: 'gym-filet-grzyb', name: 'Filet grillowany w sosie grzybowym', price: 3600, gym: true,
        desc: 'Grillowany filet z kurczaka 175 g (waga surowego), sos grzybowy 100 g, kasza gryczana 150 g, surówka z białej kapusty i marchewki 80 g',
        macro: { g: 505, kcal: 513, b: 48, t: 18, w: 39, fib: 6 } },
    ],
  },
];

// ═══ Menu FlexFit (profil gym), od 04.12.2026 ═══
// Dostępne cały dzień. Makro: tools/makro.py (gramatury Doroty 04.12.2026, tabele składu, wartości szacunkowe).
// m = { kcal, b: białko, t: tłuszcz, w: węglowodany } w gramach. price 0 = czeka na cenę (niewidoczne).
const fx = (id, name, price, desc, m, extra) => ({ id, name, price, desc, macro: m, flex: true, ...(extra || {}) });
// Szejki na białku KFD: 2 gramatury, każda z własnym makro i ceną. k/m = [kcal, białko, tłuszcz, węglowodany]
const mk = ([kcal, b, t, w]) => ({ kcal, b, t, w });
const shake = (id, name, sklad, k, m) => fx(id, name, 2400, `Mleko, białko waniliowe KFD, skyr, ${sklad}.`, mk(k),
  { sizes: true, variants: { label: 'Pojemność', options: [{ name: '500 ml' }, { name: '250 ml', delta: -800, macro: mk(m) }] } });
export const FLEX_CATEGORIES = [
  { id: 'fx-salatki', name: 'Sałatki',
    items: [
      fx('fx-klasyk', 'Kurczak klasyk', 3400, 'Delikatny grillowany kurczak na miksie świeżych sałat z chrupiącymi warzywami, podawany z sosem ziołowym i jogurtowo-ziołowym.', { kcal: 499, b: 32, t: 34, w: 15 }),
      fx('fx-halloumi', 'Hallo halloumi', 3400, 'Wytrawno-słodka sałatka z serem halloumi w wersji sezonowej z owocami i warzywami. Do tego miksy sałat i dressing na bazie sosu z żurawiny.', { kcal: 696, b: 27, t: 48, w: 41 }),
      fx('fx-gyros', 'Fit Gyros', 3400, 'Lekka i sycąca sałatka z grillowanym kurczakiem, do tego mix sałat, świeże warzywa, gorący ryż, lekki sos gyrosowy i winegret.', { kcal: 627, b: 35, t: 37, w: 36 }),
      fx('fx-ciepla', 'Na ciepło', 3400, 'W roli głównej pieczone warzywa: cukinia, papryka, marchewka, pieczarki skropione oliwą ziołową ze świeżymi warzywami.', { kcal: 297, b: 4, t: 25, w: 14 }),
      fx('fx-ciepla-kurczak', 'Na ciepło z kurczakiem', 3800, 'Pieczone warzywa: cukinia, papryka, marchewka, pieczarki skropione oliwą ziołową ze świeżymi warzywami, z grillowanym kurczakiem.', { kcal: 473, b: 31, t: 32, w: 14 }),
    ] },
  { id: 'fx-wrapy', name: 'Wrapy',
    items: [
      fx('fx-wrap-kurczak', 'Grill kurczak', 3200, 'Grillowany filet z kurczaka z warzywami z sosem ziołowo-jogurtowym.', { kcal: 469, b: 28, t: 17, w: 49 }),
      fx('fx-wrap-halloumi', 'Słodkie halloumi', 3200, 'Podsmażone halloumi, z warzywami, sosem żurawinowym i owocami granatu.', { kcal: 628, b: 25, t: 26, w: 73 }),
      fx('fx-wrap-orient', 'Orientalny', 3400, 'Chrupiący kurczak w panierce sezamowej z sosem mango-chilli z warzywami.', { kcal: 571, b: 23, t: 17, w: 82 }),
      fx('fx-wrap-szarpane', 'Szarpane z pieca', 3400, 'Pieczone aromatyczne mięso z karkówki z warzywami i sosem gyrosowym.', { kcal: 754, b: 28, t: 50, w: 48 },
        { variants: { label: 'Ostrość', options: [{ name: 'Łagodny' }, { name: 'Na ostro' }] } }),
    ] },
  { id: 'fx-nalesniki', name: 'Naleśniki wytrawne',
    items: [
      fx('fx-nal-kurczak', 'Zielone z kurczakiem', 3200, '2 szt. naleśników zielonych ze szpinakiem smażonym, z grillowanym kurczakiem, do tego sałatka ze świeżych warzyw z sosem winegret oraz jogurtowo-ziołowym.', { kcal: 423, b: 30, t: 18, w: 34 }),
      fx('fx-nal-feta', 'Zielone z fetą', 3200, '2 szt. naleśników zielonych ze szpinakiem smażonym, z fetą, do tego sałatka ze świeżych warzyw z sosem winegret oraz jogurtowo-ziołowym.', { kcal: 546, b: 23, t: 33, w: 38 }),
    ] },
  { id: 'fx-makarony', name: 'Makarony',
    items: [
      fx('fx-zielony-kurczak', 'Zielony z kurczakiem', 3200, 'Makaron z sosem szpinakowym i grillowanym kurczakiem.', { kcal: 535, b: 34, t: 12, w: 69 }),
      fx('fx-zielony-feta', 'Zielony z fetą', 3200, 'Makaron z sosem szpinakowym i fetą.', { kcal: 658, b: 27, t: 28, w: 72 }),
      fx('fx-bezowy', 'Beżowy', 3200, 'Makaron z sosem śmietanowo-grzybowym.', { kcal: 562, b: 15, t: 24, w: 67 }),
      fx('fx-bezowy-kurczak', 'Beżowy z grillowanym kurczakiem', 3600, 'Makaron z sosem śmietanowo-grzybowym i grillowanym kurczakiem.', { kcal: 650, b: 34, t: 26, w: 67 }),
      fx('fx-bolognese', 'Spaghetti bolognese', 3000, 'Z aromatycznym sosem pomidorowym i mielonym mięsem z karkówki, oprószony parmezanem.', { kcal: 624, b: 29, t: 25, w: 68 }),
    ] },
  { id: 'fx-pierogi', name: 'Pierogowo',
    items: [
      fx('fx-ruskie', 'Ruskie', 3200, '7 szt. domowych pierogów z farszem ziemniaczano-serowym, z okrasą z cebulki i łyżką kwaśnej śmietany.', { kcal: 615, b: 27, t: 22, w: 77 }),
      fx('fx-z-miesem', 'Z mięsem', 3400, '7 szt. domowych pierogów z farszem mięsnym z okrasą z cebulki i łyżką kwaśnej śmietany.', { kcal: 850, b: 52, t: 45, w: 57 }),
    ] },
  { id: 'fx-szejki', name: 'Szejki białkowe KFD', note: 'Na białku firmy KFD: 30 g białka KFD w 500 ml, 15 g w 250 ml. Wartości szacunkowe.',
    items: [
      shake('fx-szejk-truskawka', 'Strawberry Protein', 'truskawki, banan', [375, 44, 8, 36], [188, 22, 4, 18]),
      shake('fx-szejk-banan', 'Banana Vanilla', 'banan, cynamon', [414, 44, 8, 46], [207, 22, 4, 23]),
      shake('fx-szejk-czekolada', 'Chocolate Protein', 'kakao, gorzka czekolada, banan', [420, 45, 12, 37], [210, 22.5, 6, 18.5]),
      shake('fx-szejk-karmel', 'Salted Caramel', 'kajmak, banan, sól', [407, 44, 9, 35], [204, 22, 4.5, 17.5]),
      shake('fx-szejk-monte', 'Monte Protein', 'masło orzechowe, kakao, banan', [473, 49, 18, 37], [237, 24.5, 9, 18.5]),
    ] },
  { id: 'fx-shoty', name: 'Shot odpornościowy',
    items: [
      fx('fx-shot-odpornosc', 'Shot odpornościowy 200 ml', 1600, 'Imbir, sok i skórka z cytryny, miód, kurkuma.', { kcal: 10, b: 0, t: 0, w: 2 }),
    ] },
];
// Od tej godziny siłownia może zamawiać też specjały dnia, dania obiadowe i desery z ekranu (czas Polski)
export const GYM_EXTRA_FROM = '12:00';
export const GYM_EXTRA_CATS = ['obiady', 'slodkie'];   // dania mięsne i desery (aktualne wg arkusza Brak)
export const GYM_NO_HALF = true;   // na siłowni nie ma pół porcji


// ═══ Napoje (wszędzie) i desery (tylko profil „joga”) ═══
export const DRINKS = {
  id: 'napoje', name: 'Napoje',
  items: [
    { id: 'nap-cola', name: 'Coca-Cola 330 ml', price: 800, drink: true },
    { id: 'nap-cola-zero', name: 'Coca-Cola Zero 330 ml', price: 800, drink: true },
    { id: 'nap-fanta', name: 'Fanta 330 ml', price: 800, drink: true },
    { id: 'nap-lemoniada', name: 'Lemoniada jabłkowo-cynamonowa', price: 800, drink: true, desc: 'Domowa, orzeźwiająca' },
    { id: 'nap-kompot', name: 'Kompot owocowy', price: 700, drink: true, desc: 'Z sezonowych owoców' },
    { id: 'nap-woda', name: 'Woda', price: 500, drink: true,
      variants: { label: 'Rodzaj', options: [{ name: 'Niegazowana' }, { name: 'Gazowana' }] } },
  ],
};
// price 0 = jeszcze bez ceny, danie niewidoczne i niezamawialne
export const DESSERTS_JOGA = {
  id: 'desery', name: 'Desery', note: 'Lekkie i na słodko, po zajęciach',
  items: [
    { id: 'des-owsianka-banan', name: 'Owsianka bananowa z orzechami', price: 1600, only: ['joga'],
      desc: 'Kremowa owsianka z bananem i orzechami' },
    { id: 'des-owsianka-szarlotka', name: 'Owsianka szarlotkowa z kruszonką', price: 1600, only: ['joga'],
      desc: 'Kremowa owsianka w smaku szarlotki, z kruszonką' },
    { id: 'des-chia', name: 'Deser chia', price: 1500, only: ['joga'],
      desc: 'Mus truskawkowo-wiśniowy, skyr naturalny, skyr waniliowy i nasiona chia' },
  ],
};

// Grupy specjałów dnia (w tej kolejności w menu i w panelu kuchni)
export const SPECIAL_GROUPS = [
  { id: 'zupy-mieso', name: 'Zupy gotowane na mięsie', sides: false },
  { id: 'zupy-wege', name: 'Zupy wegetariańskie', sides: false },
  { id: 'zupa-sezon', name: 'Zupa sezonowa', sides: false },
  { id: 'mieso', name: 'Danie mięsne', sides: true },
  { id: 'wege', name: 'Danie wegetariańskie', sides: true },
  { id: 'ryba', name: 'Ryba', sides: true },
];

// Domyślne specjały (piątek 20.11.2026) - kuchnia zmienia je w panelu.
// Linia: „nazwa | cena” ; dopisek „| bez dodatków” wyłącza wybór dodatków.
export const DEFAULT_SPECIALS_TEXT = {
  'zupy-mieso': 'Barszcz ukraiński na kurczaku | 16\nZupa indyjska curry na kurczaku | 16',
  'zupy-wege': 'Krem pieczarkowy z grzankami | 16\nZupa warzywna curry | 16\nZupa indyjska z pieczonym kalafiorem, ciecierzycą i soczewicą | 16',
  'zupa-sezon': 'Krem dyniowy z mlekiem kokosowym i nutą imbiru | 16',
  'mieso': 'Pierogi z wołowiną | 38 | bez dodatków\nPierogi z kaczką | 38 | bez dodatków\nButter chicken | 37',
  'wege': 'Kotlety z soczewicy, ciecierzycy i suszonych pomidorów | 35\nButter chicken z wegetariańskim kurczakiem | 37\nKotlety ziemniaczano-serowe | 34',
  'ryba': 'Dorsz w sosie śmietanowo-cytrynowym | 40',
};

// Zamienia teksty z panelu na listę dań specjalnych
export function parseSpecials(textByGroup) {
  const items = [];
  for (const g of SPECIAL_GROUPS) {
    const raw = (textByGroup && textByGroup[g.id]) || '';
    raw.split('\n').forEach((line, i) => {
      const parts = line.split('|').map(s => s.trim());
      const name = parts[0];
      if (!name) return;
      const zl = parseFloat((parts[1] || '').replace(',', '.').replace(/[^\d.]/g, ''));
      if (!isFinite(zl) || zl <= 0) return;
      const noSides = parts.slice(2).some(p => /bez\s+dodatk/i.test(p));
      items.push({
        id: 'sp-' + g.id + '-' + i,
        group: g.id,
        name,
        price: Math.round(zl * 100),
        sides: g.sides && !noSides,
        half: !BEZ_POLOWKI.test(name),
        special: true,
      });
    });
  }
  return items;
}

export function findItem(id, specials) {
  for (const c of CATEGORIES) for (const it of c.items) if (it.id === id) return it;
  for (const c of GYM_CATEGORIES) for (const it of c.items) if (it.id === id) return it;
  for (const c of FLEX_CATEGORIES) for (const it of c.items) if (it.id === id) return it;
  for (const c of [DRINKS, DESSERTS_JOGA]) for (const it of c.items) if (it.id === id) return it;
  return (specials || []).find(s => s.id === id) || null;
}

// Cena jednej sztuki pozycji z wybranymi opcjami (w groszach)
export function unitPrice(item, opts = {}) {
  let p = item.price;
  if (item.variants) {
    const v = item.variants.options[opts.variant | 0] || item.variants.options[0];
    p += v.delta || 0;
  }
  if (item.half && opts.half) p = Math.round(p * (1 - POL_PORCJI_RABAT) / 100) * 100;
  p = disc(p) + OPAKOWANIE;
  if (item.extras && Array.isArray(opts.extras)) {
    for (const e of item.extras) if (opts.extras.includes(e.id)) p += disc(e.price);
  }
  return p;
}

// ─── Profile miejsc: ten sam kod, różne menu / zniżki / motyw ───
// Typ miejsca w arkuszu „Miejsca” → profil. Nazw miejsc tu NIE ma (publiczny kod).
//   standard: menu główne · gym: osobne menu fit z makro · galeria: menu główne ze zniżką
export const PROFILES = {
  standard: { discount: 0, specials: true },
  gym: { discount: 0, specials: true },   // specjały i dania obiadowe dopiero od GYM_EXTRA_FROM
  galeria: { discount: 10, specials: true },
  joga: { discount: 0, specials: false },
  taxi: { discount: 0, specials: true, pickup: true }, // taksówkarze: odbiór w lokalu, telefon obowiązkowy
};
// Które kategorie widzi dane miejsce (napoje wszędzie na końcu)
export function profileCategories(profile, hidden) {
  return profileCategoriesRaw(profile).map(c => ({ ...c, items: c.items.filter(i => i.price > 0 && !isHidden(i, hidden)) })).filter(c => c.items.length);
}

// Dania „brak na dziś” (arkusz „Brak”): klucz = id lub nazwa bez ogonków i wielkości liter.
export function normKey(s) {
  return String(s == null ? '' : s).toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}
export function isHidden(it, hidden) {
  if (!hidden || !hidden.length || !it) return false;
  return hidden.indexOf(normKey(it.id)) >= 0 || hidden.indexOf(normKey(it.name)) >= 0;
}
function profileCategoriesRaw(profile) {
  const gymNames = GYM_CATEGORIES.flatMap(c => c.items.map(i => i.name));
  if (profile === 'gym') return [...FLEX_CATEGORIES, ...CATEGORIES.filter(c => GYM_EXTRA_CATS.includes(c.id)).map(c => ({ ...c, afterNoon: true })), DRINKS];
  if (profile === 'joga') {
    const main = CATEGORIES.map(c => ({ ...c, items: c.items.filter(i => !gymNames.includes(i.name)) })).filter(c => c.items.length);
    return [...GYM_CATEGORIES, ...main, DESSERTS_JOGA, DRINKS];
  }
  return [...CATEGORIES, DRINKS];
}
// Czy dane danie można zamówić w miejscu o danym profilu (serwer odrzuca resztę)
export function allowedFor(it, profile) {
  if (it.special) return PROFILES[profile].specials;
  if (it.only) return it.only.indexOf(profile) >= 0;
  if (it.flex) return profile === 'gym';
  if (it.gym) return profile === 'joga';
  if (it.drink) return true;
  if (profile === 'gym') return CATEGORIES.some(c => GYM_EXTRA_CATS.includes(c.id) && c.items.includes(it));
  return true;
}
// Czy to danie siłownia może zamówić dopiero od GYM_EXTRA_FROM
export function gymAfterNoon(it, profile) {
  return profile === 'gym' && !it.flex && !it.drink;
}
export function profileFromType(typ) {
  typ = String(typ || '');
  if (/si[łl]ow|gym/i.test(typ)) return 'gym';
  if (/galer/i.test(typ)) return 'galeria';
  if (/jog/i.test(typ)) return 'joga';
  if (/tax|taks/i.test(typ)) return 'taxi';
  return 'standard';
}

// Zniżka procentowa dla bieżącego miejsca (ustawia strona i skrypt po rozpoznaniu miejsca).
// Zaokrąglenie do pełnych złotych: od 50 gr w górę, do 49 gr w dół.
let DISCOUNT = 0;
export function setDiscount(percent) { DISCOUNT = Math.max(0, Math.min(90, percent | 0)); }
export function disc(grosze) {
  return DISCOUNT ? Math.floor((grosze * (100 - DISCOUNT) + 5000) / 10000) * 100 : grosze;
}

// Cena pół porcji samego dania (bez dopłat)
export const halfPrice = item => unitPrice(item, { half: true });

export function zl(grosze) {
  return (grosze / 100).toFixed(2).replace('.', ',') + ' zł';
}

// Godziny przyjmowania zamówień (Pon-Sob 11:00-19:00, czas Polski)
export const OPEN_FROM = '11:30';   // pierwsza dostawa
export const OPEN_TO = '18:30';     // ostatnia dostawa
export const LEAD_MIN = 90;         // zamówienia do 90 min przed dowozem
export const SLOT_STEP = 30;        // co ile minut sloty
export const PIETRA = 12;           // M34: 12 pięter
// Kiedy w ogóle można złożyć zamówienie online (decyzja właściciela 08.12.2026): Pon.-Sob. 8:30-18:30.
// Wcześniej rano menu dnia (specjały, Brak) nie jest jeszcze gotowe.
export const ORDER_FROM = '08:30';
export const ORDER_TO = '18:30';
export const ORDER_CLOSED_MSG = 'Zamówienia online przyjmujemy od poniedziałku do soboty, 8:30-18:30.';
export function orderWindowOpen(date, minutes) {
  if (new Date(date + 'T12:00:00Z').getUTCDay() === 0) return false;
  const p = t => { const x = t.split(':').map(Number); return x[0] * 60 + x[1]; };
  return minutes >= p(ORDER_FROM) && minutes <= p(ORDER_TO);
}
// Odbiór w bistro (taxi): konkretna godzina co 15 min, najwcześniej za 30 min
export const PICKUP_FROM = '11:30';
export const PICKUP_TO = '18:45';
export const PICKUP_STEP = 15;
export const PICKUP_LEAD = 30;
export function pickupSlots(day, nowDate, nowMin) {
  if (new Date(day + 'T12:00:00Z').getUTCDay() === 0 || day < nowDate) return [];
  const out = [], h = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  const p = t => { const x = t.split(':').map(Number); return x[0] * 60 + x[1]; };
  for (let t = p(PICKUP_FROM); t <= p(PICKUP_TO); t += PICKUP_STEP) if (!(day === nowDate && t < nowMin + PICKUP_LEAD)) out.push(h(t));
  return out;
}
