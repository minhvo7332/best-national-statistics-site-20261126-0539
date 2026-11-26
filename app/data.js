// StatAtlas data: 48 countries, 8 indicators, year 2023.
// Source: World Bank World Development Indicators (WDI), verified 2026-11-26
// against api.worldbank.org for every value below. GDP is current US$,
// population is mid-year, life expectancy at birth in years, growth is annual
// real GDP growth %, inflation is annual consumer-price %, unemployment is the
// modelled ILO estimate % of the labour force, internet users are % of the
// population. null means the World Bank publishes no 2023 value for that cell.
// Each row: [ISO3 code, name, region, population, GDP $bn, GDP per capita $,
// life expectancy, GDP growth %, inflation %, unemployment %, internet users %]

export const DATA_YEAR = 2023;
export const DATA_SOURCE =
  'World Bank, World Development Indicators 2023 (api.worldbank.org)';

export const INDICATORS = [
  { key: 'pop', label: 'Population', unit: 'people', decimals: 0 },
  { key: 'gdp', label: 'GDP', unit: '$bn', decimals: 1 },
  { key: 'gdppc', label: 'GDP per capita', unit: '$', decimals: 0 },
  { key: 'life', label: 'Life expectancy', unit: 'years', decimals: 1 },
  { key: 'growth', label: 'GDP growth', unit: '% / yr', decimals: 1 },
  { key: 'infl', label: 'Inflation', unit: '% / yr', decimals: 1 },
  { key: 'unem', label: 'Unemployment', unit: '%', decimals: 1 },
  { key: 'net', label: 'Internet users', unit: '% of pop.', decimals: 1 },
];

export const COUNTRY_ROWS = [
  ['IND', 'India', 'Asia', 1438069596, 3500.9, 2434, 72.0, 7.2, 5.6, 4.2, 60.3],
  ['CHN', 'China', 'Asia', 1410710000, 18270.4, 12951, 78.0, 5.4, 0.2, 4.7, 90.6],
  ['USA', 'United States', 'North America', 336755052, 27811.5, 82587, 78.4, 2.9, 4.1, 3.6, 93.5],
  ['IDN', 'Indonesia', 'Asia', 281190067, 1371.2, 4876, 71.1, 5.0, 3.7, 3.3, 69.2],
  ['PAK', 'Pakistan', 'Asia', 247504495, 336.7, 1360, 67.6, -0.4, 30.8, 5.2, null],
  ['NGA', 'Nigeria', 'Africa', 227882945, 487.4, 2139, 54.5, 3.3, 24.7, 3.1, 40.1],
  ['BRA', 'Brazil', 'South America', 211140729, 2191.1, 10378, 75.8, 3.2, 4.6, 7.9, 84.2],
  ['BGD', 'Bangladesh', 'Asia', 171466990, 437.4, 2551, 74.7, 5.8, 9.9, 3.4, 44.5],
  ['RUS', 'Russia', 'Europe', 143826130, 2046.3, 13987, 73.3, 4.1, 5.9, 3.1, 92.2],
  ['MEX', 'Mexico', 'North America', 129739759, 1794.4, 13831, 75.1, 3.1, 5.5, 2.8, 81.2],
  ['ETH', 'Ethiopia', 'Africa', 128691692, 135.9, 1056, 67.3, 6.6, 30.2, 3.4, 20.3],
  ['JPN', 'Japan', 'Asia', 124516650, 4384.9, 35215, 84.0, 0.7, 3.3, 2.6, 85.0],
  ['PHL', 'Philippines', 'Asia', 114891199, 437.1, 3804, 69.8, 5.5, 6.0, 2.2, 77.9],
  ['EGY', 'Egypt', 'Africa', 114535772, 395.9, 3457, 71.6, 3.8, 33.9, 6.8, 74.0],
  ['COD', 'DR Congo', 'Africa', 105789731, 69.8, 660, 61.9, 8.5, null, 4.5, 19.0],
  ['VNM', 'Vietnam', 'Asia', 100352192, 433.8, 4323, 74.6, 5.0, 3.3, 1.6, 78.1],
  ['IRN', 'Iran', 'Asia', 90608707, 457.5, 5049, 77.7, 5.3, 44.6, 8.1, 83.7],
  ['TUR', 'Turkiye', 'Asia', 85325965, 1141.2, 13375, 77.2, 5.0, 53.9, 9.4, 86.0],
  ['DEU', 'Germany', 'Europe', 83287273, 4562.2, 54777, 81.0, -0.9, 5.9, 3.1, 92.5],
  ['THA', 'Thailand', 'Asia', 71702435, 517.0, 7211, 76.4, 2.2, 1.2, 0.7, 89.5],
  ['GBR', 'United Kingdom', 'Europe', 68526000, 3420.8, 49920, 81.2, 0.3, 6.8, 4.0, 95.4],
  ['FRA', 'France', 'Europe', 68372286, 3056.3, 44700, 82.8, 1.4, 4.9, 7.3, 86.8],
  ['TZA', 'Tanzania', 'Africa', 66617606, 79.0, 1224, 67.0, 5.1, 3.8, 1.6, 28.4],
  ['ZAF', 'South Africa', 'Africa', 63212384, 381.4, 6034, 66.1, 0.8, 6.1, 32.1, 78.3],
  ['ITA', 'Italy', 'Europe', 58984216, 2316.9, 39280, 83.4, 0.9, 5.6, 7.6, 87.0],
  ['KEN', 'Kenya', 'Africa', 55339003, 107.5, 1943, 63.6, 5.7, 7.7, 5.4, 32.1],
  ['MMR', 'Myanmar', 'Asia', 54133798, 66.8, 1233, 66.9, 1.0, null, 3.0, null],
  ['COL', 'Colombia', 'South America', 52321152, 366.9, 7012, 77.7, 0.8, 11.7, 9.6, 77.3],
  ['KOR', 'South Korea', 'Asia', 51712619, 1844.8, 35674, 83.4, 1.6, 3.6, 2.7, 97.4],
  ['SDN', 'Sudan', 'Africa', 50042791, 39.9, 797, 66.3, -29.4, null, null, null],
  ['UGA', 'Uganda', 'Africa', 48656601, 48.8, 1002, 68.3, 5.3, 5.4, 2.8, 9.3],
  ['ESP', 'Spain', 'Europe', 48352528, 1619.5, 33493, 83.9, 2.5, 3.5, 12.2, 95.4],
  ['DZA', 'Algeria', 'Africa', 46164219, 247.9, 5370, 76.3, 4.1, 9.3, 11.6, 76.2],
  ['ARG', 'Argentina', 'South America', 45538401, 649.5, 14262, 77.4, -1.9, 133.5, 6.1, 89.2],
  ['IRQ', 'Iraq', 'Asia', 45074049, 268.9, 5965, 72.3, 0.5, 4.4, 15.2, 81.8],
  ['CAN', 'Canada', 'North America', 40049088, 2196.6, 54848, 81.6, 2.0, 3.9, 5.4, 94.1],
  ['UKR', 'Ukraine', 'Europe', 37732836, 181.2, 5140, 73.4, 5.5, 12.8, null, 81.6],
  ['MAR', 'Morocco', 'Africa', 37712505, 146.0, 3814, 75.3, 3.7, 6.1, 8.9, 91.0],
  ['AGO', 'Angola', 'Africa', 36749906, 106.0, 2886, 64.6, 1.3, 13.6, 14.1, 37.9],
  ['UZB', 'Uzbekistan', 'Asia', 35652307, 107.5, 3016, 72.4, 6.3, 10.0, 4.4, 89.0],
  ['MYS', 'Malaysia', 'Asia', 35126298, 399.9, 11386, 76.7, 3.5, 2.5, 3.9, 97.7],
  ['PER', 'Peru', 'South America', 33845617, 268.0, 7919, 77.7, -0.4, 6.5, 4.9, 79.5],
  ['GHA', 'Ghana', 'Africa', 33787914, 80.5, 2384, 65.5, 3.1, 38.1, 2.8, 70.7],
  ['SAU', 'Saudi Arabia', 'Asia', 33702731, 1218.6, 36157, 78.7, 0.5, 2.5, 4.0, 100.0],
  ['MOZ', 'Mozambique', 'Africa', 33635160, 20.9, 622, 63.6, 5.5, 7.1, 6.7, 19.9],
  ['NPL', 'Nepal', 'Asia', 29694614, 41.0, 1382, 70.4, 2.0, 7.1, 10.4, 45.8],
  ['CMR', 'Cameroon', 'Africa', 28372687, 48.8, 1720, 63.7, 3.3, 7.4, 3.6, 42.2],
  ['AUS', 'Australia', 'Oceania', 26659922, 1734.5, 65058, 83.1, 3.6, 5.6, 3.7, 96.1],
];

// Column positions in each row, so views never use magic numbers.
export const COL = {
  code: 0,
  name: 1,
  region: 2,
  pop: 3,
  gdp: 4,
  gdppc: 5,
  life: 6,
  growth: 7,
  infl: 8,
  unem: 9,
  net: 10,
};

// Indicator key -> column position, for sort and rank helpers.
export const INDICATOR_COL = {
  pop: COL.pop,
  gdp: COL.gdp,
  gdppc: COL.gdppc,
  life: COL.life,
  growth: COL.growth,
  infl: COL.infl,
  unem: COL.unem,
  net: COL.net,
};

// O(1) lookup by ISO code, built once and cached for every view.
const countryByCodeCache = new Map(
  COUNTRY_ROWS.map((row) => [row[COL.code], row]),
);

export function cachedCountryLookup(code) {
  return countryByCodeCache.get(String(code).toUpperCase()) ?? null;
}

// Rank of one country (1 = largest) on an indicator, skipping null cells.
export function rankOfCountry(code, indicatorKey) {
  const col = INDICATOR_COL[indicatorKey];
  const row = cachedCountryLookup(code);
  if (!row || row[col] === null) return null;
  let rank = 1;
  for (const other of COUNTRY_ROWS) {
    if (other[col] !== null && other[col] > row[col]) rank += 1;
  }
  return rank;
}

// Median of an indicator across the countries that report it.
export function medianOfIndicator(indicatorKey) {
  const col = INDICATOR_COL[indicatorKey];
  const values = COUNTRY_ROWS.map((row) => row[col])
    .filter((v) => v !== null)
    .sort((a, b) => a - b);
  if (values.length === 0) return null;
  const mid = Math.floor(values.length / 2);
  return values.length % 2
    ? values[mid]
    : (values[mid - 1] + values[mid]) / 2;
}

// Totals for the live header counters, computed from the rows themselves.
export function totalPopulationCovered() {
  return COUNTRY_ROWS.reduce((sum, row) => sum + row[COL.pop], 0);
}

export function totalGdpCoveredBn() {
  return COUNTRY_ROWS.reduce((sum, row) => sum + row[COL.gdp], 0);
}
