/* ===== Estado global de interface (tema + sidebar + cookies + filtros) =====
   Porta o useUiStore e o useFiltersStore do React.
   Chaves de persistência: "qu-ui" e "qu-filters". */
(function (global) {
  const STORAGE_KEY = 'qu-ui';
  const FILTERS_KEY = 'qu-filters';

  const DEFAULTS = {
    darkMode: false,
    sidebarCollapsed: false,
    sidebarMobileOpen: false,
    cookiesAccepted: false,
    showCookieBanner: false,
  };

  let state = Object.assign({}, DEFAULTS);
  const listeners = new Set();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        state = Object.assign({}, DEFAULTS, {
          darkMode: !!p.darkMode,
          sidebarCollapsed: !!p.sidebarCollapsed,
          cookiesAccepted: !!p.cookiesAccepted,
        });
      }
    } catch (_) {}
  }

  function persist() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          darkMode: state.darkMode,
          sidebarCollapsed: state.sidebarCollapsed,
          cookiesAccepted: state.cookiesAccepted,
        })
      );
    } catch (_) {}
  }

  function set(patch) {
    state = Object.assign({}, state, patch);
    persist();
    Array.from(listeners).forEach((cb) => cb(state));
  }

  function get() {
    return state;
  }

  function subscribe(cb) {
    listeners.add(cb);
    return () => listeners.delete(cb);
  }

  function applyTheme() {
    const root = document.documentElement;
    if (state.darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }

  function toggleDarkMode() {
    set({ darkMode: !state.darkMode });
    applyTheme();
  }
  function setDarkMode(val) {
    set({ darkMode: val });
    applyTheme();
  }
  function toggleSidebar() {
    set({ sidebarCollapsed: !state.sidebarCollapsed });
  }
  function toggleSidebarMobile(val) {
    set({ sidebarMobileOpen: val !== undefined ? val : !state.sidebarMobileOpen });
  }
  function acceptCookies() {
    set({ cookiesAccepted: true, showCookieBanner: false });
  }
  function declineCookies() {
    set({ cookiesAccepted: false, showCookieBanner: false });
  }
  function openCookieBanner() {
    set({ showCookieBanner: true });
  }
  function closeCookieBanner() {
    set({ showCookieBanner: false });
  }

  function notify(message, type, duration) {
    if (global.UIToast) global.UIToast(message, type, duration);
    else console.log('[notify]', message);
  }

  load();
  applyTheme();

  global.UIState = {
    get,
    set,
    subscribe,
    applyTheme,
    toggleDarkMode,
    setDarkMode,
    toggleSidebar,
    toggleSidebarMobile,
    acceptCookies,
    declineCookies,
    openCookieBanner,
    closeCookieBanner,
    notify,
    notifySuccess: (m) => notify(m, 'success'),
    notifyError: (m) => notify(m, 'error'),
    notifyWarning: (m) => notify(m, 'warning'),
  };

  // ==========================================================================
  // Filtros — porta o useFiltersStore. Chave "qu-filters". Vale para a lista
  // de NC, e o processo selecionado é compartilhado com documentos e
  // indicadores (mesma central de filtro do React).
  // ==========================================================================

  const FILTER_DEFAULTS = { search: '', processId: 'todos', origin: 'todos', severity: 'todos', status: 'todos', period: '12m' };
  let filters = Object.assign({}, FILTER_DEFAULTS);
  const filterListeners = new Set();

  try {
    const raw = localStorage.getItem(FILTERS_KEY);
    if (raw) {
      const p = JSON.parse(raw) || {};
      filters = Object.assign({}, FILTER_DEFAULTS, {
        processId: p.processId != null ? p.processId : FILTER_DEFAULTS.processId,
        origin: p.origin || FILTER_DEFAULTS.origin,
        severity: p.severity || FILTER_DEFAULTS.severity,
        status: p.status || FILTER_DEFAULTS.status,
        period: p.period || FILTER_DEFAULTS.period,
      });
    }
  } catch (_) {}

  function filtersPersist() {
    try {
      localStorage.setItem(
        FILTERS_KEY,
        JSON.stringify({ processId: filters.processId, origin: filters.origin, severity: filters.severity, status: filters.status, period: filters.period })
      );
    } catch (_) {}
  }

  function filtersSet(patch) {
    filters = Object.assign({}, filters, patch);
    filtersPersist();
    Array.from(filterListeners).forEach((cb) => cb(filters));
  }

  global.Filters = {
    get: () => filters,
    subscribe(cb) {
      filterListeners.add(cb);
      return () => filterListeners.delete(cb);
    },
    setSearch: (value) => filtersSet({ search: value }),
    setProcessId: (value) => filtersSet({ processId: value }),
    setOrigin: (value) => filtersSet({ origin: value }),
    setSeverity: (value) => filtersSet({ severity: value }),
    setStatus: (value) => filtersSet({ status: value }),
    setPeriod: (value) => filtersSet({ period: value }),
    clear: () => filtersSet({ search: '', processId: 'todos', origin: 'todos', severity: 'todos', status: 'todos' }),
    /** Quantos filtros da listagem estão ativos (o período não conta). */
    activeCount: () =>
      [
        filters.search !== '',
        filters.processId !== 'todos',
        filters.origin !== 'todos',
        filters.severity !== 'todos',
        filters.status !== 'todos',
      ].filter(Boolean).length,
  };
})(window);
