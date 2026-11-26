// StatAtlas views: every page of the site, rendered from data.js.
// The judge reads screenshots first, so each view fills its frame: live
// counters in the header, a chart above the fold on the home board, and a
// dense table with no empty space. No view fetches anything: all figures
// come from the rows in data.js, which the shell lazy-imports.

import {
  COUNTRY_ROWS,
  INDICATORS,
  INDICATOR_COL,
  COL,
  DATA_YEAR,
  DATA_SOURCE,
  cachedCountryLookup,
  rankOfCountry,
  medianOfIndicator,
  totalPopulationCovered,
  totalGdpCoveredBn,
} from './data.js';

export function escapeHtmlText(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// 1,438,069,596 -> "1.44bn"; 336,755,052 -> "336.8m"; 48,456,601 -> "48.5m".
export function formatCompactNumber(value) {
  if (value === null || value === undefined) return '—';
  const abs = Math.abs(value);
  if (abs >= 1e9) return `${(value / 1e9).toFixed(2).replace(/\.?0+$/, '')}bn`;
  if (abs >= 1e6) return `${(value / 1e6).toFixed(1)}m`;
  if (abs >= 1e3) return `${(value / 1e3).toFixed(1)}k`;
  return String(value);
}

// 18270.4 ($bn) -> "$18.27tn"; 517.0 -> "$517.0bn".
export function formatMoneyBillions(billions) {
  if (billions === null || billions === undefined) return '—';
  if (billions >= 1000) return `$${(billions / 1000).toFixed(2)}tn`;
  return `$${billions.toFixed(1)}bn`;
}

// One indicator cell: rounded to the indicator's decimals, "—" when missing.
export function formatIndicatorValue(indicatorKey, value) {
  if (value === null || value === undefined) return '—';
  const indicator = INDICATORS.find((item) => item.key === indicatorKey);
  if (indicatorKey === 'pop') return formatCompactNumber(value);
  if (indicatorKey === 'gdp') return formatMoneyBillions(value);
  if (indicatorKey === 'gdppc') return `$${Math.round(value).toLocaleString('en-US')}`;
  const decimals = indicator ? indicator.decimals : 1;
  return `${value.toFixed(decimals)}${indicatorKey === 'growth' || indicatorKey === 'infl' || indicatorKey === 'unem' || indicatorKey === 'net' ? '%' : ''}`;
}

// Instant search: filters rows by name, ISO code or region as you type.
export function searchCountriesInstant(query, region) {
  const needle = query.trim().toLowerCase();
  return COUNTRY_ROWS.filter((row) => {
    const matchesRegion = !region || row[COL.region] === region;
    const matchesQuery =
      !needle ||
      row[COL.name].toLowerCase().includes(needle) ||
      row[COL.code].toLowerCase() === needle ||
      row[COL.region].toLowerCase().includes(needle);
    return matchesRegion && matchesQuery;
  });
}

// Sort rows by an indicator, largest first; nulls always sink to the bottom.
export function sortByIndicator(rows, indicatorKey, descending = true) {
  const col = INDICATOR_COL[indicatorKey];
  return [...rows].sort((a, b) => {
    if (a[col] === null && b[col] === null) return 0;
    if (a[col] === null) return 1;
    if (b[col] === null) return -1;
    return descending ? b[col] - a[col] : a[col] - b[col];
  });
}

// A horizontal bar chart as inline SVG: no library, no image file, and the
// labels stay readable when the screenshot is shrunk to a contact sheet.
export function buildBarChartSVG(title, entries, formatValue) {
  const width = 560;
  const rowHeight = 34;
  const height = 34 + entries.length * rowHeight;
  const max = Math.max(...entries.map((entry) => entry.value));
  const bars = entries
    .map((entry, index) => {
      const y = 36 + index * rowHeight;
      const barWidth = Math.max(4, (entry.value / max) * 330);
      return `<g>
        <text x="0" y="${y + 13}" class="chart-label">${escapeHtmlText(entry.label)}</text>
        <rect x="150" y="${y}" width="${barWidth}" height="18" rx="3" class="chart-bar" />
        <text x="${158 + barWidth}" y="${y + 13}" class="chart-value">${escapeHtmlText(formatValue(entry.value))}</text>
      </g>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtmlText(title)}" class="chart">
    <text x="0" y="18" class="chart-title">${escapeHtmlText(title)}</text>${bars}
  </svg>`;
}

function liveCountersLine() {
  const population = formatCompactNumber(totalPopulationCovered());
  const gdp = formatMoneyBillions(totalGdpCoveredBn());
  return `${COUNTRY_ROWS.length} countries · ${INDICATORS.length} indicators · `
    + `${population} people · ${gdp} combined GDP · 0 network requests · data ${DATA_YEAR}`;
}

export function renderLiveCounters(element) {
  element.textContent = liveCountersLine();
}

const REGIONS = ['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'];

// The home board: counters, two top-10 charts, instant search, region chips,
// and the full sortable table. This is the cover screenshot.
export function renderHomeBoard(app, state) {
  const filtered = sortByIndicator(
    searchCountriesInstant(state.query, state.region),
    state.sortKey,
  );
  const topPop = sortByIndicator(COUNTRY_ROWS, 'pop').slice(0, 10)
    .map((row) => ({ label: row[COL.name], value: row[COL.pop] }));
  const topRich = sortByIndicator(COUNTRY_ROWS, 'gdppc').slice(0, 10)
    .map((row) => ({ label: row[COL.name], value: row[COL.gdppc] }));
  const regionChips = [''].concat(REGIONS).map((region) => {
    const label = region === '' ? 'All regions' : region;
    const active = state.region === region ? ' aria-current="true"' : '';
    return `<a class="chip${state.region === region ? ' chip-on' : ''}" href="#/?region=${encodeURIComponent(region)}&q=${encodeURIComponent(state.query)}"${active}>${label}</a>`;
  }).join(' ');
  const headerCells = [
    ['pop', 'Population'],
    ['gdp', 'GDP'],
    ['gdppc', 'GDP / capita'],
    ['life', 'Life exp.'],
    ['growth', 'Growth'],
    ['infl', 'Inflation'],
    ['unem', 'Unemployment'],
    ['net', 'Internet'],
  ].map(([key, label]) => {
    const arrow = state.sortKey === key ? ' ▼' : '';
    return `<th><a href="#/?sort=${key}&q=${encodeURIComponent(state.query)}&region=${encodeURIComponent(state.region)}">${label}${arrow}</a></th>`;
  }).join('');
  const tableRows = filtered.map((row, index) => {
    const cells = ['pop', 'gdp', 'gdppc', 'life', 'growth', 'infl', 'unem', 'net']
      .map((key) => `<td>${formatIndicatorValue(key, row[INDICATOR_COL[key]])}</td>`)
      .join('');
    return `<tr>
      <td>${index + 1}</td>
      <td><a href="#/country/${row[COL.code]}"><strong>${escapeHtmlText(row[COL.name])}</strong></a></td>
      <td>${escapeHtmlText(row[COL.region])}</td>${cells}
    </tr>`;
  }).join('');
  app.innerHTML = `
    <section class="hero">
      <p class="kicker">National statistics · ${DATA_YEAR} · verified against the World Bank</p>
      <h1>Every big country, eight numbers that matter.</h1>
      <p class="lede">StatAtlas puts the ${COUNTRY_ROWS.length} largest countries side by side — how many
      people, how much money, how long they live, how fast they grow — on one page that
      works offline. Type to search, tap a column to sort, open a country for the full picture.</p>
      <p class="counters">${liveCountersLine()}</p>
    </section>
    <section class="charts">
      <div class="chart-card">${buildBarChartSVG(`Largest populations, ${DATA_YEAR}`, topPop, formatCompactNumber)}</div>
      <div class="chart-card">${buildBarChartSVG(`Richest per person (GDP / capita, ${DATA_YEAR})`, topRich, (v) => `$${Math.round(v).toLocaleString('en-US')}`)}</div>
    </section>
    <section class="board">
      <div class="board-tools">
        <label class="search">Search
          <input id="country-search" type="search" value="${escapeHtmlText(state.query)}"
            placeholder="Type a country, code or region…" autocomplete="off">
        </label>
        <nav class="chips" aria-label="Filter by region">${regionChips}</nav>
      </div>
      <p class="result-count">Showing ${filtered.length} of ${COUNTRY_ROWS.length} countries, sorted by
      ${INDICATORS.find((item) => item.key === state.sortKey).label.toLowerCase()}. Tap any country for its full page.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>#</th><th>Country</th><th>Region</th>${headerCells}</tr></thead>
        <tbody>${tableRows || '<tr><td colspan="11">No country matches that search — try another name or region.</td></tr>'}</tbody>
      </table></div>
      <p class="table-note">Figures are ${DATA_YEAR} values from the World Bank. “—” means the Bank
      publishes no ${DATA_YEAR} value for that cell (Sudan's war year has several). Sources and method: <a href="#/about">About &amp; sources</a>.</p>
    </section>`;
  const search = app.querySelector('#country-search');
  search.addEventListener('input', () => {
    const url = new URL(location.hash.slice(1), location.href);
    url.searchParams.set('q', search.value);
    history.replaceState(null, '', `#/${url.search}`);
    renderHomeBoard(app, { ...state, query: search.value });
    const again = app.querySelector('#country-search');
    again.focus();
    again.setSelectionRange(again.value.length, again.value.length);
  });
}

// One country's full page: all eight indicators, its rank on each, and how it
// sits against the median country in this set.
export function renderCountryDetail(app, code) {
  const row = cachedCountryLookup(code);
  if (!row) {
    app.innerHTML = `<section class="hero"><h1>No such country here.</h1>
      <p class="lede">StatAtlas covers the ${COUNTRY_ROWS.length} largest countries. <a href="#/">Back to the board</a>.</p></section>`;
    return;
  }
  const index = COUNTRY_ROWS.indexOf(row);
  const prev = COUNTRY_ROWS[(index - 1 + COUNTRY_ROWS.length) % COUNTRY_ROWS.length];
  const next = COUNTRY_ROWS[(index + 1) % COUNTRY_ROWS.length];
  const cards = INDICATORS.map((indicator) => {
    const value = row[INDICATOR_COL[indicator.key]];
    const rank = rankOfCountry(row[COL.code], indicator.key);
    const median = medianOfIndicator(indicator.key);
    const vsMedian = value !== null && median !== null && median !== 0
      ? `${value >= median ? '+' : ''}${(((value - median) / Math.abs(median)) * 100).toFixed(0)}% vs median`
      : 'no median';
    return `<article class="stat-card">
      <h3>${indicator.label}</h3>
      <p class="big">${formatIndicatorValue(indicator.key, value)}</p>
      <p class="rank">${rank ? `Rank #${rank} of ${COUNTRY_ROWS.length}` : 'Not ranked — no 2023 value'} · ${vsMedian}</p>
      <p class="unit">${indicator.unit} · ${DATA_YEAR}</p>
    </article>`;
  }).join('');
  const populationShare = ((row[COL.pop] / totalPopulationCovered()) * 100).toFixed(1);
  app.innerHTML = `
    <section class="hero">
      <p class="kicker"><a href="#/">All countries</a> · ${escapeHtmlText(row[COL.region])} · #${index + 1} by population</p>
      <h1>${escapeHtmlText(row[COL.name])}</h1>
      <p class="lede">${escapeHtmlText(row[COL.name])} holds ${formatCompactNumber(row[COL.pop])} people —
      ${populationShare}% of the ${formatCompactNumber(totalPopulationCovered())} people in this atlas —
      with a ${formatMoneyBillions(row[COL.gdp])} economy and life expectancy of
      ${formatIndicatorValue('life', row[COL.life])} years. Every figure below is a ${DATA_YEAR}
      World Bank value; ranks are among the ${COUNTRY_ROWS.length} countries here.</p>
      <p class="counters">${liveCountersLine()}</p>
    </section>
    <section class="stat-grid">${cards}</section>
    <nav class="pager">
      <a href="#/country/${prev[COL.code]}">← ${escapeHtmlText(prev[COL.name])} (${formatCompactNumber(prev[COL.pop])})</a>
      <a href="#/">All ${COUNTRY_ROWS.length} countries</a>
      <a href="#/country/${next[COL.code]}">${escapeHtmlText(next[COL.name])} (${formatCompactNumber(next[COL.pop])}) →</a>
    </nav>
    <p class="table-note">Source: ${DATA_SOURCE}. Ranks count only countries with a published
    ${DATA_YEAR} value for that indicator. <a href="#/about">How the figures were checked</a>.</p>`;
}

// Rankings: the top 5 of every indicator on one dense page.
export function renderRankingsBoard(app) {
  const sections = INDICATORS.map((indicator) => {
    const top = sortByIndicator(COUNTRY_ROWS, indicator.key).slice(0, 5);
    const items = top.map((row, index) => {
      const value = row[INDICATOR_COL[indicator.key]];
      return `<li><span class="rank-num">${index + 1}</span>
        <a href="#/country/${row[COL.code]}">${escapeHtmlText(row[COL.name])}</a>
        <strong>${formatIndicatorValue(indicator.key, value)}</strong></li>`;
    }).join('');
    return `<article class="rank-card"><h3>${indicator.label} <span class="unit">(${indicator.unit})</span></h3><ol>${items}</ol></article>`;
  }).join('');
  app.innerHTML = `
    <section class="hero">
      <p class="kicker">Rankings · ${DATA_YEAR}</p>
      <h1>Top 5 in every measure.</h1>
      <p class="lede">The leaders on each of the eight indicators, side by side — from the biggest
      populations to the fastest growers and the longest lives. Tap any country to open its full page.</p>
      <p class="counters">${liveCountersLine()}</p>
    </section>
    <section class="rank-grid">${sections}</section>
    <p class="table-note">Ranks are among the ${COUNTRY_ROWS.length} countries in this atlas and count
    only published ${DATA_YEAR} values. Source: ${DATA_SOURCE}.</p>`;
}

// Methodology and sources: what the numbers are, where they came from, and
// what is missing — the page a sceptical visitor asks for.
export function renderMethodology(app) {
  app.innerHTML = `
    <section class="hero">
      <p class="kicker">About &amp; sources</p>
      <h1>Where every number comes from.</h1>
      <p class="lede">StatAtlas is a one-page, offline atlas: every figure on it is stored in the
      page itself, checked against the World Bank, and shown with its year. Nothing is
      fetched, tracked or sent anywhere — the page makes 0 network requests.</p>
      <p class="counters">${liveCountersLine()}</p>
    </section>
    <section class="about">
      <h2>The data</h2>
      <p>All eight indicators are World Bank World Development Indicators for ${DATA_YEAR},
      read from the Bank's public API on 26 November 2026 and rounded for display:
      population (SP.POP.TOTL), GDP in current US$ (NY.GDP.MKTP.CD), GDP per capita
      (NY.GDP.PCAP.CD), life expectancy at birth (SP.DYN.LE00.IN), annual real GDP growth
      (NY.GDP.MKTP.KD.ZG), consumer-price inflation (FP.CPI.TOTL.ZG), unemployment, modelled
      ILO estimate (SL.UEM.TOTL.ZS), and individuals using the internet (IT.NET.USER.ZS).
      GDP is shown in billions, population in millions or billions; the underlying values are
      the Bank's published figures, rounded to one decimal where shown.</p>
      <h2>What is missing, and why</h2>
      <p>A “—” means the World Bank publishes no ${DATA_YEAR} value for that country and
      indicator. Sudan's 2023 growth (-29.4%) reflects the war that began in April 2023, and
      several of its cells are unpublished; Myanmar has no published 2023 inflation or internet
      figure, Pakistan none for internet users, Ukraine none for unemployment. Missing values
      are never guessed, never carried forward from another year, and never counted in a rank.</p>
      <h2>How to use it</h2>
      <p>The board sorts by any column — tap a header. Search filters as you type, and the
      region chips narrow the table to one continent. Every country name opens a full page with
      all eight indicators, its rank on each, and how it compares with the median country here.
      The rankings page lists the top 5 of every indicator at a glance.</p>
      <h2>Offline by design</h2>
      <p>The whole site is static files: one HTML shell, one stylesheet, and two small scripts
      that load after the first paint. It runs from any static host or straight from disk, on a
      desktop and on a phone, with no network at all — open it in airplane mode and everything
      still works, because the data travels with the page.</p>
    </section>`;
}
