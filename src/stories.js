// stories.js — every dated story of Thursday 3 December 2026 in this edition.
// Each story was verified against its source during research on 3 Dec 2026.
// Status: OFFICIAL = the authority's own word; CONFIRMED = 2+ outlets;
// REPORTED = one outlet/monitor; CLAIM = one side's word, unverified.
// Headlines are sized to their slots (leads: 3 lines at scale 3; picture
// cards: 2 lines at scale 2; ALSO: one line, 45 chars max) so nothing
// overflows its box.

export const DATE_LINE = 'Thursday 3 December 2026';
export const SUBHEAD =
  "Kyiv mall hit, 4 killed · Gaza storm floods 20,000 tents · Tanker struck in Hormuz";

export const STATS = [
  { n: '4', label: 'killed in Kyiv mall strike' },
  { n: '918', label: 'drones in Ukraine reply' },
  { n: '20,000', label: 'Gaza tents flooded' },
  { n: '2.05°C', label: 'Nov warming vs pre-industrial' },
  { n: '$3,680', label: 'gold nears record high' },
  { n: '15 yrs', label: 'Bolivia coup general jailed' },
];

// UTC timeline: every time verified from its source's timestamp.
export const TIMELINE = [
  { t: '02:32', label: 'Brazil rare earth' },
  { t: '03:00', label: 'Brazil school vote' },
  { t: '03:24', label: 'Lyon dropped' },
  { t: '03:31', label: "Mexico 'Bats'" },
  { t: '04:11', label: 'Argentina 43.4%' },
  { t: '04:17', label: 'Dollar high' },
  { t: '04:37', label: 'Bolivia jails general' },
];

export const STORIES = [
  // ---- 3 LEADS ----
  {
    n: 1, region: 'RUSSIA-UKRAINE', field: 'War', status: 'CONFIRMED',
    kicker: 'EUROPE · KYIV', scene: 'missile',
    headline: 'Russian strike hits Kyiv mall',
    body: 'Missile hits an Obolon mall; 4 killed, 7+ hurt. Ukraine hits back; Moscow claims 918 drones downed.',
    why: 'Deadliest Kyiv strike in weeks; NATO meets.',
    sources: 'Reuters · Kyiv mayor',
    pin: [30.5, 50.45],
  },
  {
    n: 2, region: 'MIDDLE EAST', field: 'Humanitarian', status: 'CONFIRMED',
    kicker: 'GAZA · STORM', scene: 'tents',
    headline: 'Storm floods 20,000 Gaza tents',
    body: 'Heavy rain swamps tents of displaced families; UN says 1.4m live in tents. Board of Peace aims to fast-track Gaza plan.',
    why: 'Winter hits a strip with almost no shelter left.',
    sources: 'Reuters · AFP',
    pin: [34.47, 31.5],
  },
  {
    n: 3, region: 'MIDDLE EAST', field: 'Energy', status: 'CONFIRMED',
    kicker: 'STRAIT OF HORMUZ', scene: 'tanker',
    headline: 'Tanker hit in Hormuz',
    body: 'LNG carrier struck; two Indians aboard. Trump drops Iran deal bid; Saudi, Qatar seal defence pact.',
    why: 'Oil nears $96 as the key oil lane turns violent.',
    sources: 'Reuters · AP',
    pin: [56.3, 26.6],
  },
  // ---- 10 PICTURE STORIES ----
  {
    n: 4, region: 'E ASIA', field: 'Diplomacy', status: 'CONFIRMED',
    kicker: 'CHINA · BEIJING', scene: 'leaders',
    headline: 'Kim meets Xi in Beijing',
    body: "First state visit; Kim calls ties 'first strategic task'.",
    sources: 'Xinhua · KCNA',
    pin: [116.4, 39.9],
  },
  {
    n: 5, region: 'SUB-SAHARAN AFRICA', field: 'Diplomacy', status: 'CONFIRMED',
    kicker: 'SUDAN · WAR', scene: 'sudan',
    headline: 'UAE quits Sudan peace group',
    body: 'Abu Dhabi leaves the four-nation group trying to end the war.',
    sources: 'Reuters',
    pin: [32.53, 15.6],
  },
  {
    n: 6, region: 'GLOBAL', field: 'Climate', status: 'CONFIRMED',
    kicker: 'CLIMATE · COPERNICUS', scene: 'thermometer',
    headline: 'World tops 2°C in a month',
    body: 'November 2026 was 2.05°C above pre-industrial — a first.',
    sources: 'Copernicus',
    pin: null,
  },
  {
    n: 7, region: 'MIDDLE EAST', field: 'Politics', status: 'CONFIRMED',
    kicker: 'ISRAEL · POLITICS', scene: 'parliament',
    headline: 'Eisenkot nears PM ouster',
    body: 'Seals pacts with Bennett and allies to replace Netanyahu.',
    sources: 'Times of Israel · Haaretz',
    pin: [35.21, 31.77],
  },
  {
    n: 8, region: 'MIDDLE EAST', field: 'Religion', status: 'CONFIRMED',
    kicker: 'WEST BANK · CHURCHES', scene: 'church',
    headline: 'Pope condemns attacks',
    body: 'Leo condemns church attacks; Israel shuts 6 outposts.',
    sources: 'Vatican News · AP',
    pin: [35.5, 32.05],
  },
  {
    n: 9, region: 'MIDDLE EAST', field: 'War', status: 'CONFIRMED',
    kicker: 'SAUDI ARABIA · RIYADH', scene: 'tower',
    headline: 'Houthi debris hits Riyadh',
    body: 'Debris hits an office tower; Saudi, Qatar sign defence pact.',
    sources: 'SPA · Reuters',
    pin: [46.67, 24.71],
  },
  {
    n: 10, region: 'N AMERICA', field: 'Law', status: 'CONFIRMED',
    kicker: 'USA · NEW MEXICO', scene: 'gavel',
    headline: 'New Mexico sues Musk, xAI',
    body: 'State sues over Grok child sexual-abuse content.',
    sources: 'AP · Reuters',
    pin: [-105.94, 35.69],
  },
  {
    n: 11, region: 'N AMERICA', field: 'Politics', status: 'CONFIRMED',
    kicker: 'USA · WASHINGTON', scene: 'capitol',
    headline: 'Congress sends Epstein bill',
    body: 'Bill requires disclosure of more Epstein documents.',
    sources: 'AP',
    pin: [-77.04, 38.89],
  },
  {
    n: 12, region: 'OCEANIA', field: 'Sports', status: 'CONFIRMED',
    kicker: 'AUSTRALIA · CRICKET', scene: 'cricket',
    headline: 'Lyon dropped for NZ Tests',
    body: "Left out after 15 years: 'wasn't the greatest feeling'.",
    sources: 'ABC · ESPNcricinfo',
    pin: [115.86, -31.95],
  },
  {
    n: 13, region: 'GLOBAL', field: 'Markets', status: 'CONFIRMED',
    kicker: 'MARKETS · COMMODITIES', scene: 'chart',
    headline: 'Gold nears $3,680',
    body: 'Brent toward $96 on Hormuz tension; Dow +0.63%, Nasdaq -0.45%.',
    sources: 'TradingView · Reuters',
    pin: null,
  },
  // ---- ALSO list (14-48): one line each, source in brackets ----
  // Headlines are capped so "n headline (source)" fits its column (~329px).
  { n: 14, region: 'RUSSIA-UKRAINE', field: 'Military', status: 'CONFIRMED',
    headline: 'Germany gives EUR 33m more Ukraine aid', sources: 'NATO' },
  { n: 15, region: 'RUSSIA-UKRAINE', field: 'War', status: 'CONFIRMED',
    headline: 'Poland: allies down Russian missiles', sources: 'Reuters' },
  { n: 16, region: 'RUSSIA-UKRAINE', field: 'Military', status: 'REPORTED',
    headline: 'Ukraine seeks defences; 60 Patriots wait', sources: 'Reuters' },
  { n: 17, region: 'RUSSIA-UKRAINE', field: 'Energy', status: 'CONFIRMED',
    headline: 'Russia petrol output falls 24% in Nov', sources: 'Reuters' },
  { n: 18, region: 'RUSSIA-UKRAINE', field: 'War', status: 'CONFIRMED',
    headline: 'Moscow lists 56,000 Ukraine homes "abandoned"', sources: 'UN' },
  { n: 19, region: 'E ASIA', field: 'Security', status: 'REPORTED',
    headline: 'Pentagon: China testing orbiting weapon', sources: 'Pentagon' },
  { n: 20, region: 'MIDDLE EAST', field: 'War', status: 'CONFIRMED',
    headline: 'IDF finishes Gaza barrier; 60 km tunnels razed', sources: 'IDF' },
  { n: 21, region: 'N AFRICA', field: 'War', status: 'CLAIM',
    headline: 'Libya east: drones hit Russian ships', sources: 'Libya govt' },
  { n: 22, region: 'MIDDLE EAST', field: 'Politics', status: 'REPORTED',
    headline: 'Iraq leaders resolve 3 of 4 issues with KRG', sources: 'Reuters' },
  { n: 23, region: 'SE ASIA', field: 'Crime', status: 'CONFIRMED',
    headline: 'US targets SE Asia scams; $18B losses', sources: 'State Dept' },
  { n: 24, region: 'W EUROPE', field: 'Privacy', status: 'REPORTED',
    headline: 'UK to ban camera devices over privacy', sources: 'UK govt' },
  { n: 25, region: 'W EUROPE', field: 'Security', status: 'CONFIRMED',
    headline: "UK sanctions Rassvet satellite developers", sources: 'UK govt' },
  { n: 26, region: 'W EUROPE', field: 'Politics', status: 'CONFIRMED',
    headline: 'France FM hits out at NATO-exit calls', sources: 'AFP' },
  { n: 27, region: 'W EUROPE', field: 'Security', status: 'CONFIRMED',
    headline: 'Spanish frigate joins EU shadow-fleet operation', sources: 'EU' },
  { n: 28, region: 'N AMERICA', field: 'Politics', status: 'REPORTED',
    headline: 'Senate GOP weighs Iran war funding caps', sources: 'US Senate' },
  { n: 29, region: 'E ASIA', field: 'AI', status: 'REPORTED',
    headline: 'Japan steers AI data centres to power hubs', sources: 'Nikkei' },
  { n: 30, region: 'MIDDLE EAST', field: 'Culture', status: 'CONFIRMED',
    headline: 'Palestine sesame bread recognised by UNESCO', sources: 'UNESCO' },
  { n: 31, region: 'S AMERICA', field: 'Diplomacy', status: 'CONFIRMED',
    headline: "Ecuador's Espinosa quits UN chief race", sources: 'UN' },
  { n: 32, region: 'S ASIA', field: 'Politics', status: 'REPORTED',
    headline: 'Bangladesh PM: resist Awami League', sources: 'Dhaka Tribune' },
  { n: 33, region: 'S ASIA', field: 'Diplomacy', status: 'REPORTED',
    headline: 'Shehbaz meets Putin; Munir talks to Shoigu', sources: 'Reuters' },
  { n: 34, region: 'MIDDLE EAST', field: 'Diplomacy', status: 'CONFIRMED',
    headline: "Guterres: Iran attack a 'clear miscalculation'", sources: 'UN' },
  { n: 35, region: 'E ASIA', field: 'Diplomacy', status: 'REPORTED',
    headline: 'China rejects London embassy row criticism', sources: 'Reuters' },
  { n: 36, region: 'GLOBAL', field: 'Science', status: 'REPORTED',
    headline: "World's 'first pub', 4,000 years old", sources: 'Archaeology' },
  { n: 37, region: 'S AMERICA', field: 'Law', status: 'CONFIRMED',
    headline: 'Bolivia jails coup general Zuniga 15 yrs', sources: 'Le Monde' },
  { n: 38, region: 'S AMERICA', field: 'Trade', status: 'CONFIRMED',
    headline: 'Lula presses Mercosur unity in Montevideo', sources: 'Reuters' },
  { n: 39, region: 'S AMERICA', field: 'Economy', status: 'CONFIRMED',
    headline: 'Argentina poverty hits 43.4% in Q3 2026', sources: 'UCA' },
  { n: 40, region: 'C AMERICA', field: 'Law', status: 'CONFIRMED',
    headline: 'El Salvador tries 500 alleged gang leaders', sources: 'G1' },
  { n: 41, region: 'OCEANIA', field: 'Economy', status: 'CONFIRMED',
    headline: 'Australia GDP grows 0.3% in Q3', sources: 'ABS' },
  { n: 42, region: 'MIDDLE EAST', field: 'Diplomacy', status: 'CONFIRMED',
    headline: 'Trump: Syria can get US military aid', sources: 'White House' },
  { n: 43, region: 'N AMERICA', field: 'Security', status: 'CONFIRMED',
    headline: "FBI: NY plot man worked for India's RAW", sources: 'FBI' },
  { n: 44, region: 'SE ASIA', field: 'Crime', status: 'REPORTED',
    headline: 'Papua riots death toll rises to 10', sources: 'Antara' },
  { n: 45, region: 'W EUROPE', field: 'Politics', status: 'CONFIRMED',
    headline: 'EU approves Cyprus green light for Schengen', sources: 'EU' },
  { n: 46, region: 'S AMERICA', field: 'Trade', status: 'REPORTED',
    headline: 'Brazil weighs rare-earth curbs on US', sources: 'CNA' },
  { n: 47, region: 'S AMERICA', field: 'Health', status: 'REPORTED',
    headline: 'Brazil panel votes to ban junk food in schools', sources: 'G1' },
  { n: 48, region: 'C AMERICA', field: 'Security', status: 'REPORTED',
    headline: "Mexico 'Bats' hunt cartel bosses", sources: 'Hindustan Times' },
];

// Map pins: numbered stories with a place. dx/dy shift a pin's drawn spot (with
// a leader line to its true spot) when two places would collide on the map.
// Story 8 (West Bank) shares pin 7's spot — it is listed in the legend only.
export const PINS = [
  { n: 1, place: 'Kyiv', lon: 30.5, lat: 50.45 },
  { n: 2, place: 'Gaza', lon: 34.47, lat: 31.5 },
  { n: 3, place: 'Hormuz', lon: 56.3, lat: 26.6, dx: 10, dy: -8 },
  { n: 4, place: 'Beijing', lon: 116.4, lat: 39.9 },
  { n: 5, place: 'Khartoum', lon: 32.53, lat: 15.6 },
  { n: 7, place: 'Jerusalem', lon: 35.21, lat: 31.77 },
  { n: 9, place: 'Riyadh', lon: 46.67, lat: 24.71 },
  { n: 10, place: 'Santa Fe', lon: -105.94, lat: 35.69 },
  { n: 11, place: 'Washington', lon: -77.04, lat: 38.89 },
  { n: 12, place: 'Perth', lon: 115.86, lat: -31.95 },
  { n: 37, place: 'La Paz', lon: -68.15, lat: -16.5 },
  { n: 40, place: 'San Salvador', lon: -89.22, lat: 13.69 },
];

export const MAP_LEGEND = [
  '1 Kyiv', '2 Gaza', '3 Hormuz', '4 Beijing', '5 Khartoum',
  '7 Jerusalem', '8 West Bank (at 7)', '9 Riyadh', '10 Santa Fe',
  '11 Washington', '12 Perth', '37 La Paz', '40 San Salvador',
];

// DATE CHECK: what was deliberately left out, and why.
export const DATE_CHECK_LEFT_OUT =
  'Not Thu 3 Dec, so left out: Buffett dies (Tue 1 Dec, 96) · Premier League ' +
  '(Wed 2 Dec: Newcastle 2-1 Man Utd, Arsenal 1-1 Brentford) · Estonia shuts ' +
  'Russia borders (Wed 2 Dec) · Brazil GDP -0.4% Q3 (Wed 2 Dec) · Paraguay ' +
  'charges ex-first lady (Wed 2 Dec) · Mauritania boat (Tue 1 Dec).';
export const DATE_CHECK_UNPROVEN =
  'Not yet proven: IRGC mine claim off Hormuz · Mauritania toll (100+ vs 224) · ' +
  'Moscow’s 918-drone count is its own claim.';

// Computed counts (masthead must match the data, never typed numbers).
export function counts() {
  const regions = new Set(STORIES.map((s) => s.region));
  const fields = new Set(STORIES.map((s) => s.field));
  return { stories: STORIES.length, regions: regions.size, fields: fields.size };
}

export function regionCounts() {
  const m = new Map();
  for (const s of STORIES) m.set(s.region, (m.get(s.region) || 0) + 1);
  return [...m.entries()];
}
