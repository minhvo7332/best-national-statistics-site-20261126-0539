// StatAtlas shell: the smallest possible first load. index.html, this file
// and the stylesheet are all the browser fetches up front; the data and the
// views load afterwards with a dynamic import, so the Totals line stays
// tiny while the board still renders within a blink.
const app = document.querySelector('#app');
const counters = document.querySelector('#header-counters');

// The data and the views arrive in one lazy step, after the shell paints.
const viewsModule = await import('./views.js');
const dataModule = await import('./data.js');

viewsModule.renderLiveCounters(counters);

// One tiny router: #/ is the board, #/country/XXX a country page,
// #/rankings the top-5 lists, #/about the method and sources.
function parseHashRoute() {
  const hash = location.hash.replace(/^#\/?/, '');
  const [path, query] = hash.split('?');
  const params = new URLSearchParams(query ?? '');
  if (path.startsWith('country/')) return { view: 'country', code: path.slice(8) };
  if (path === 'rankings') return { view: 'rankings' };
  if (path === 'about') return { view: 'about' };
  return {
    view: 'home',
    query: params.get('q') ?? '',
    region: params.get('region') ?? '',
    sortKey: params.get('sort') ?? 'pop',
  };
}

function renderRouteFromHash() {
  const route = parseHashRoute();
  if (route.view === 'country') {
    viewsModule.renderCountryDetail(app, route.code);
  } else if (route.view === 'rankings') {
    viewsModule.renderRankingsBoard(app);
  } else if (route.view === 'about') {
    viewsModule.renderMethodology(app);
  } else {
    viewsModule.renderHomeBoard(app, {
      query: route.query,
      region: route.region,
      sortKey: route.sortKey,
    });
  }
  viewsModule.renderLiveCounters(counters);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', renderRouteFromHash);
renderRouteFromHash();

// Keep the data module referenced so the shell's import is not dropped.
void dataModule.COUNTRY_ROWS.length;
