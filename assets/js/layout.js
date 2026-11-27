/* ===== Layout do Conforme (três shells) + biblioteca de componentes =====
   Shell PUBLIC (navbar + rodapé) para o site, shell APP (sidebar + topbar) para
   as páginas app-*.html e shell BLANK (autenticação / 404). A escolha vem de
   <body data-shell>. Expõe os helpers UI.* e liga os handlers de tema, idioma,
   menus, abas e diálogos.

   O diálogo de nova não conformidade mora aqui porque aparece em mais de uma
   tela (botão "+ Nova NC" do topbar, em todas as páginas do SGQ, e o botão
   próprio da lista de NCs) — as duas entradas precisam abrir exatamente o
   mesmo formulário e aplicar a mesma regra (prazo sugerido por severidade). */
(function (global) {
  const SHELL = (document.body.getAttribute('data-shell') || 'public').toLowerCase();
  const BASE_TITLE = 'Conforme — Qualidade & ISO';

  function t(key, opts) {
    return global.I18n ? global.I18n.t(key, opts) : key;
  }
  function tArr(key) {
    return global.I18n ? global.I18n.tArr(key) : [];
  }
  function lang() {
    return global.I18n ? global.I18n.getLang() : 'pt-BR';
  }

  const F = global.Format;
  const Q = global.Query;
  const fmtNumber = (v) => F.formatNumber(v, lang());
  const fmtDate = (v) => F.formatDate(v, lang());
  const fmtDateTime = (v) => F.formatDateTime(v, lang());
  const fmtTime = (v) => F.formatTime(v, lang());
  const fmtIndicator = (value, unit) => Q.formatIndicatorValue(value, unit, lang());
  const fmtMonth = (monthKey) => Q.formatMonthLabel(monthKey, lang());
  const fmtMonthLong = (monthKey) => Q.formatMonthLong(monthKey, lang());

  const LANGS = global.I18n ? global.I18n.LANGUAGES : [{ code: 'pt-BR', flag: '🇧🇷', label: 'Português' }];

  /** Escapa um valor usado dentro de um atributo ou de um nó de texto. */
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /** Título do documento: "<página> · Conforme — Qualidade & ISO". */
  function setTitle(title) {
    document.title = title ? `${title} · ${BASE_TITLE}` : BASE_TITLE;
  }

  // Carrega os scripts compartilhados uma única vez (pwa).
  (function loadScriptsOnce() {
    ['assets/js/pwa.js'].forEach((src) => {
      if (!document.querySelector(`script[src="${src}"]`)) {
        const sc = document.createElement('script');
        sc.src = src;
        document.head.appendChild(sc);
      }
    });
  })();

  const control =
    'focus-ring w-full rounded-lg border border-themed bg-transparent px-3.5 py-2.5 text-sm text-body placeholder:text-muted';

  // ============================================================
  // Helpers de renderização compartilhados
  // ============================================================
  function langMenu() {
    return LANGS.map(
      (l) =>
        `<button type="button" class="flex w-full items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 ${
          l.code === lang() ? 'font-medium text-brand-600' : 'text-body'
        }" data-action="set-lang" data-lang="${l.code}"><span>${l.flag}</span> ${l.label}${
          l.code === lang() ? icon('check', { size: 14, className: 'ml-auto' }) : ''
        }</button>`
    ).join('');
  }

  function langDropdown(id) {
    return (
      `<div class="relative" id="${id}"><button type="button" data-action="toggle-lang" data-menu="#${id}-menu" aria-label="Language" class="flex h-10 w-10 items-center justify-center rounded-full border border-themed text-base hover:bg-gray-50 dark:hover:bg-gray-800">${
        (LANGS.find((l) => l.code === lang()) || LANGS[0]).flag
      }</button><div id="${id}-menu" class="surface-card absolute right-0 mt-3 w-44 rounded-xl border py-1 shadow-theme-lg hidden z-50">${langMenu()}</div></div>`
    );
  }

  // ---- Badge — porta o React Badge ----
  const BADGE_SOFT = {
    brand: 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400',
    success: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500',
    warning: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500',
    error: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500',
    gray: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
  };
  const BADGE_SOLID = {
    brand: 'bg-brand-500 text-white',
    success: 'bg-success-500 text-white',
    warning: 'bg-warning-500 text-white',
    error: 'bg-error-500 text-white',
    gray: 'bg-gray-500 text-white',
  };
  const BADGE_DOT = {
    brand: 'bg-brand-500',
    success: 'bg-success-500',
    warning: 'bg-warning-500',
    error: 'bg-error-500',
    gray: 'bg-gray-400',
  };
  // badge(label, color, opts) — opts: { variant:'soft'|'solid', dot:bool, icon:name }
  function badge(label, color, opts) {
    color = color || 'brand';
    opts = opts || {};
    const solid = opts.variant === 'solid';
    const styles = solid ? BADGE_SOLID[color] || BADGE_SOLID.brand : BADGE_SOFT[color] || BADGE_SOFT.brand;
    const dot = opts.dot
      ? `<span class="h-1.5 w-1.5 shrink-0 rounded-full ${solid ? 'bg-white' : BADGE_DOT[color] || BADGE_DOT.gray}"></span>`
      : '';
    const ic = opts.icon ? icon(opts.icon, { size: 12, strokeWidth: 2.2 }) : '';
    return `<span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${styles}">${dot}${ic}${label}</span>`;
  }

  // ---- StatusPill — porta o React src/components/qu/StatusPill.tsx ----

  const NC_STATUS_COLOR = { aberta: 'error', 'em-analise': 'warning', 'em-acao': 'brand', 'aguardando-eficacia': 'gray', encerrada: 'success' };
  const NC_STATUS_ICON = { aberta: 'alert-circle', 'em-analise': 'fishbone', 'em-acao': 'clipboard-list', 'aguardando-eficacia': 'clock', encerrada: 'check-circle' };
  function ncStatusPill(status) {
    return badge(t('ncStatuses.' + status), NC_STATUS_COLOR[status] || 'gray', { icon: NC_STATUS_ICON[status] });
  }

  const SEVERITY_COLOR = { baixa: 'gray', media: 'brand', alta: 'warning', critica: 'error' };
  function severityPill(severity) {
    return badge(t('severities.' + severity), SEVERITY_COLOR[severity] || 'gray', { dot: true });
  }

  const ORIGIN_ICON = { auditoria: 'clipboard-check', cliente: 'user', processo: 'factory', fornecedor: 'truck', publico: 'globe' };
  function originBadge(origin) {
    return badge(t('origins.' + origin), 'gray', { icon: ORIGIN_ICON[origin] });
  }

  const ACTION_KIND_COLOR = { contencao: 'error', corretiva: 'brand', preventiva: 'success' };
  function actionKindBadge(kind) {
    return badge(t('actionKinds.' + kind), ACTION_KIND_COLOR[kind] || 'gray');
  }

  const CAUSE_ICON = { metodo: 'list', maquina: 'wrench', 'mao-de-obra': 'users', material: 'package', medida: 'target', 'meio-ambiente': 'globe' };
  function causeBadge(category) {
    return badge(t('causes.' + category), 'brand', { icon: CAUSE_ICON[category] });
  }

  function lateBadge(days) {
    return (
      `<span class="inline-flex items-center gap-1.5 rounded-full bg-error-50 px-2.5 py-1 text-xs font-medium text-error-600 dark:bg-error-500/15 dark:text-error-500">` +
      icon('alert-triangle', { size: 12, strokeWidth: 2.2 }) +
      `${t('actions.lateBy', { count: days })}</span>`
    );
  }

  const DOC_STATUS_COLOR = { rascunho: 'gray', 'em-aprovacao': 'warning', vigente: 'success', obsoleto: 'error' };
  const DOC_STATUS_ICON = { rascunho: 'edit', 'em-aprovacao': 'clock', vigente: 'file-check', obsoleto: 'archive' };
  function docStatusPill(status) {
    return badge(t('docStatuses.' + status), DOC_STATUS_COLOR[status] || 'gray', { icon: DOC_STATUS_ICON[status] });
  }

  const REVIEW_COLOR = { 'em-dia': 'success', 'a-vencer': 'warning', vencido: 'error', na: 'gray' };
  function reviewStatePill(state) {
    if (state === 'na') return '<span class="text-xs text-muted">—</span>';
    return badge(t('reviewStates.' + state), REVIEW_COLOR[state] || 'gray', { dot: true });
  }

  const RESULT_COLOR = { pendente: 'gray', conforme: 'success', 'nao-conforme': 'error', observacao: 'warning', na: 'gray' };
  const RESULT_ICON = { pendente: 'clock', conforme: 'check', 'nao-conforme': 'x-circle', observacao: 'eye', na: 'minus' };
  function resultPill(result) {
    return badge(t('auditResults.' + result), RESULT_COLOR[result] || 'gray', { icon: RESULT_ICON[result] });
  }

  const AUDIT_STATE_COLOR = { planejada: 'gray', atrasada: 'error', 'em-andamento': 'brand', realizada: 'success' };
  function auditStatePill(state) {
    return badge(t('auditStates.' + state), AUDIT_STATE_COLOR[state] || 'gray', { dot: true });
  }

  const INDICATOR_STATE_COLOR = { 'na-meta': 'success', atencao: 'warning', fora: 'error' };
  function indicatorStatePill(state) {
    return badge(t('indicatorStates.' + state), INDICATOR_STATE_COLOR[state] || 'gray', { dot: true });
  }

  function directionBadge(direction) {
    return (
      `<span class="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">` +
      icon(direction === 'maior-melhor' ? 'trending-up' : 'trending-down', { size: 12, strokeWidth: 2.2 }) +
      `${t('directions.' + direction)}</span>`
    );
  }

  const TRAINING_STATE_COLOR = { 'em-dia': 'success', 'a-vencer': 'warning', vencido: 'error', pendente: 'gray' };
  const TRAINING_ICON = { 'em-dia': 'check-circle', 'a-vencer': 'clock', vencido: 'alert-triangle', pendente: 'minus' };
  function trainingStatePill(state) {
    return badge(t('trainingStates.' + state), TRAINING_STATE_COLOR[state] || 'gray', { icon: TRAINING_ICON[state] });
  }

  /** Quadradinho da matriz cargo × treinamento. */
  const TRAINING_CELL_CLASS = {
    'em-dia': 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500',
    'a-vencer': 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500',
    vencido: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500',
    pendente: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300',
  };

  // ---- Avatar — porta o React Avatar ----
  const AVATAR_SIZE = {
    xs: 'h-7 w-7 text-[10px]',
    sm: 'h-9 w-9 text-xs',
    md: 'h-11 w-11 text-sm',
    lg: 'h-14 w-14 text-base',
    xl: 'h-16 w-16 text-lg',
  };
  function initialsOf(name) {
    if (!name) return '?';
    return String(name)
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => (p[0] || '').toUpperCase())
      .join('');
  }
  function avatar(src, name, size) {
    const cls = AVATAR_SIZE[size || 'md'];
    const inner = src
      ? `<img src="${esc(src)}" alt="${esc(name || '')}" loading="lazy" class="rounded-full object-cover ${cls}"/>`
      : `<span class="flex items-center justify-center rounded-full bg-brand-500 font-bold text-white ${cls}">${esc(
          initialsOf(name)
        )}</span>`;
    return `<span class="relative inline-flex shrink-0">${inner}</span>`;
  }

  // ---- KpiCard — porta o React qu/KpiCard ----
  const KPI_BG = {
    brand: 'bg-brand-50 dark:bg-brand-500/15',
    success: 'bg-success-50 dark:bg-success-500/15',
    warning: 'bg-warning-50 dark:bg-warning-500/15',
    error: 'bg-error-50 dark:bg-error-500/15',
    info: 'bg-blue-light-50 dark:bg-blue-light-500/15',
  };
  const KPI_COLOR = {
    brand: 'text-brand-500',
    success: 'text-success-600',
    warning: 'text-warning-600',
    error: 'text-error-500',
    info: 'text-blue-light-500',
  };
  // kpiCard(o) — o: { title, value, icon, accent, hint, trend, trendValue }
  function kpiCard(o) {
    const accent = o.accent || 'brand';
    const up = o.trend === 'up';
    const trend = o.trend
      ? `<span class="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
          up
            ? 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500'
            : 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
        }">${icon(up ? 'arrow-up' : 'arrow-down', { size: 12, strokeWidth: 2.5 })}${o.trendValue || ''}</span>`
      : '';
    return (
      `<div class="surface-card rounded-2xl border border-themed p-5 shadow-theme-sm md:p-6">` +
      `<div class="flex items-start justify-between gap-3">` +
      `<div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${KPI_BG[accent]}">${icon(o.icon, {
        size: 22,
        className: KPI_COLOR[accent],
      })}</div>` +
      trend +
      `</div>` +
      `<div class="mt-5 min-w-0"><span class="text-sm text-muted">${o.title}</span>` +
      `<h4 class="mt-2 text-title-sm font-bold break-words text-heading">${o.value}</h4>` +
      (o.hint ? `<p class="mt-1 text-xs text-muted">${o.hint}</p>` : '') +
      `</div></div>`
    );
  }

  function emptyState(o) {
    o = o || {};
    return (
      `<div class="flex flex-col items-center justify-center py-16 text-center">` +
      `<span class="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">${icon(
        o.icon || 'package',
        { size: 28 }
      )}</span>` +
      `<h3 class="mt-5 text-lg font-semibold text-heading">${o.title || ''}</h3>` +
      (o.description ? `<p class="mt-2 max-w-sm text-sm text-muted">${o.description}</p>` : '') +
      (o.action ? `<div class="mt-6">${o.action}</div>` : '') +
      `</div>`
    );
  }

  function breadcrumb(items) {
    const lis = items
      .map((item, i) => {
        const last = i === items.length - 1;
        const ic = item.icon ? icon(item.icon, { size: 15 }) : '';
        const content =
          item.href && !last
            ? `<a href="${item.href}" class="inline-flex items-center gap-1.5 text-muted transition hover:text-brand-600 dark:hover:text-brand-400">${ic}${esc(
                item.label
              )}</a>`
            : `<span ${last ? 'aria-current="page"' : ''} class="inline-flex items-center gap-1.5 ${
                last ? 'font-medium text-heading' : 'text-muted'
              }">${ic}${esc(item.label)}</span>`;
        const sep = !last ? icon('chevron-right', { size: 14, className: 'text-gray-400' }) : '';
        return `<li class="flex items-center gap-1.5">${content}${sep}</li>`;
      })
      .join('');
    return `<nav aria-label="Breadcrumb"><ol class="flex flex-wrap items-center gap-1.5 text-sm">${lis}</ol></nav>`;
  }

  function pageHeader(o) {
    return (
      `<div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">` +
      `<div class="min-w-0">` +
      (o.crumbs && o.crumbs.length ? `<div class="mb-2">${breadcrumb(o.crumbs)}</div>` : '') +
      `<h1 class="text-2xl font-bold text-heading">${esc(o.title)}</h1>` +
      (o.subtitle ? `<p class="mt-1 text-sm text-muted">${esc(o.subtitle)}</p>` : '') +
      `</div>` +
      (o.action ? `<div class="shrink-0">${o.action}</div>` : '') +
      `</div>`
    );
  }

  // switchToggle(checked, attrs, size)
  function switchToggle(checked, attrs, size) {
    const sizeClass = size === 'sm' ? 'h-5 w-9' : 'h-6 w-11';
    const thumbSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
    const activeTranslate = size === 'sm' ? 'translate-x-4' : 'translate-x-5';
    return (
      `<button type="button" role="switch" aria-checked="${!!checked}" ${attrs || ''} class="relative inline-flex shrink-0 items-center rounded-full transition ${sizeClass} ${
        checked ? 'bg-brand-500' : 'bg-gray-200 dark:bg-gray-700'
      }"><span class="inline-block transform rounded-full bg-white shadow-theme-xs transition ${thumbSize} ${
        checked ? activeTranslate : 'translate-x-1'
      }"></span></button>`
    );
  }

  // ---- FilterBar — porta o React FilterBar / FilterSelect ----
  function filterSelect(o) {
    const opts = o.options
      .map(
        (op) =>
          `<option value="${esc(op.value)}" ${String(op.value) === String(o.value) ? 'selected' : ''}>${esc(
            op.label
          )}</option>`
      )
      .join('');
    return (
      `<label class="flex min-w-0 items-center gap-2 text-sm text-muted">` +
      (o.label ? `<span class="whitespace-nowrap">${o.label}</span>` : '') +
      `<select data-filter="${o.name}" class="focus-ring min-w-0 max-w-full rounded-lg border border-themed bg-transparent px-3 py-2 text-sm text-body">${opts}</select></label>`
    );
  }

  function filterBar(o) {
    o = o || {};
    const search = o.search
      ? `<div class="relative w-full lg:max-w-xs"><span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">${icon(
          'search',
          { size: 16 }
        )}</span><input data-filter-search value="${esc(o.searchValue || '')}" placeholder="${esc(
          o.searchPlaceholder || ''
        )}" class="focus-ring w-full rounded-lg border border-themed bg-transparent py-2 pr-3 pl-9 text-sm text-body"/></div>`
      : '';
    return (
      `<div class="surface-card mb-5 flex flex-col gap-3 rounded-xl border p-4 lg:flex-row lg:items-center">` +
      search +
      (o.children ? `<div class="flex flex-wrap items-center gap-3">${o.children}</div>` : '') +
      (o.action ? `<div class="lg:ml-auto">${o.action}</div>` : '') +
      `</div>`
    );
  }

  /**
   * Abas — porta o React Tabs. Todos os painéis são renderizados e o clique só
   * troca qual fica visível; assim nenhuma aba precisa ser redesenhada (a
   * cadeia dos 5 porquês, por exemplo, mantém o que já foi digitado).
   */
  function tabs(items, active) {
    active = active || 0;
    const heads = items
      .map(
        (it, i) =>
          `<button type="button" role="tab" aria-selected="${i === active}" data-tab="${i}" class="-mb-px inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition ${
            i === active
              ? 'border-brand-500 text-brand-600 dark:text-brand-400'
              : 'border-transparent text-muted hover:border-gray-300 hover:text-body dark:hover:border-gray-700'
          }">${it.icon ? icon(it.icon, { size: 16 }) : ''}${it.label}</button>`
      )
      .join('');
    const panels = items
      .map(
        (it, i) =>
          `<div data-tab-panel="${i}" role="tabpanel" class="pt-5 text-sm text-body ${i === active ? '' : 'hidden'}">${
            it.content
          }</div>`
      )
      .join('');
    return (
      `<div data-tabs><div class="flex gap-1 overflow-x-auto border-b border-themed no-scrollbar" role="tablist">${heads}</div>` +
      panels +
      `</div>`
    );
  }

  // ---- ApexCharts — porta o React ApexChart (mesmos padrões de tema) ----
  function chart(el, o) {
    if (typeof global.ApexCharts === 'undefined' || !el) return null;
    const dark = UIState.get().darkMode;
    const fg = dark ? '#98a2b3' : '#667085';
    const grid = dark ? '#1f2937' : '#e4e7ec';
    const options = o.options || {};
    const merged = Object.assign({}, options, {
      chart: Object.assign(
        {
          type: o.type,
          height: o.height || 300,
          width: o.width || '100%',
          fontFamily: 'Outfit, sans-serif',
          foreColor: fg,
          toolbar: { show: false },
          zoom: { enabled: false },
        },
        options.chart
      ),
      series: o.series,
      colors: options.colors || ['#465fff', '#12b76a', '#f79009', '#f04438', '#0ba5ec'],
      grid: Object.assign({ borderColor: grid, strokeDashArray: 4 }, options.grid),
      tooltip: Object.assign({ theme: dark ? 'dark' : 'light' }, options.tooltip),
      legend: Object.assign({ labels: { colors: fg } }, options.legend),
      dataLabels: Object.assign({ enabled: false }, options.dataLabels),
      stroke: Object.assign({ curve: 'smooth', width: 2 }, options.stroke),
    });
    delete merged.type;
    const instance = new global.ApexCharts(el, merged);
    instance.render();
    return instance;
  }

  // ============================================================
  // Diálogos genéricos
  // ============================================================
  const MODAL_SIZE = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-2xl', xl: 'max-w-4xl' };

  function dialogHost() {
    let host = document.getElementById('qu-dialog-host');
    if (!host) {
      host = document.createElement('div');
      host.id = 'qu-dialog-host';
      document.body.appendChild(host);
    }
    return host;
  }

  function dialogOpen() {
    const host = document.getElementById('qu-dialog-host');
    return !!(host && host.firstElementChild);
  }

  function closeDialog() {
    const host = document.getElementById('qu-dialog-host');
    if (host) host.innerHTML = '';
    document.body.style.overflow = '';
  }

  /**
   * mountDialog(opts) — opts: { title, subtitle, size, body, footer, onMount(api) }
   * `api` traz { root, body, close, setBody(html) }.
   */
  function mountDialog(opts) {
    const host = dialogHost();
    const size = MODAL_SIZE[opts.size] || MODAL_SIZE.md;
    host.innerHTML =
      `<div class="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-gray-900/60 p-4 backdrop-blur-sm sm:items-center" data-dialog>` +
      `<div class="surface-card my-auto w-full ${size} overflow-hidden rounded-2xl border shadow-theme-xl">` +
      `<header class="flex items-start justify-between gap-3 border-b border-themed px-5 py-4"><div class="min-w-0">` +
      `<h3 class="text-base font-semibold text-heading">${esc(opts.title || '')}</h3>` +
      (opts.subtitle ? `<p class="mt-0.5 truncate text-xs text-muted">${esc(opts.subtitle)}</p>` : '') +
      `</div><button type="button" data-dialog-close class="shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" aria-label="${esc(
        t('common.cancel')
      )}">${icon('x', { size: 20 })}</button></header>` +
      `<div class="max-h-[70vh] overflow-y-auto px-5 py-5" data-dialog-body>${opts.body || ''}</div>` +
      (opts.footer
        ? `<footer class="flex flex-wrap items-center justify-end gap-2 border-t border-themed px-5 py-3">${opts.footer}</footer>`
        : '') +
      `</div></div>`;

    document.body.style.overflow = 'hidden';
    const root = host.firstElementChild;
    root.addEventListener('click', (e) => {
      if (e.target === root) closeDialog();
    });
    root.querySelectorAll('[data-dialog-close]').forEach((b) => b.addEventListener('click', closeDialog));

    const api = {
      root,
      body: root.querySelector('[data-dialog-body]'),
      close: closeDialog,
      $(sel) {
        return root.querySelector(sel);
      },
      setBody(html) {
        api.body.innerHTML = html;
      },
    };
    if (opts.onMount) opts.onMount(api);
    return api;
  }

  function cancelButton() {
    return `<button type="button" data-dialog-close class="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800">${t(
      'common.cancel'
    )}</button>`;
  }
  function submitButton(form, label, attrs) {
    return `<button type="submit" form="${form}" ${attrs || ''} class="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50">${label}</button>`;
  }
  function errorBox(message) {
    if (!message) return '';
    return (
      `<p class="flex items-start gap-2 rounded-lg bg-error-50 px-3 py-2 text-sm text-error-600 dark:bg-error-500/15 dark:text-error-500">` +
      icon('alert-triangle', { size: 16, className: 'mt-0.5 shrink-0' }) +
      `<span class="min-w-0">${esc(message)}</span></p>`
    );
  }
  function field(label, id, inner, hint) {
    return (
      `<div class="min-w-0"><label class="mb-1.5 block text-sm font-medium text-heading" for="${id}">${label}</label>` +
      inner +
      (hint ? `<p class="mt-1 text-xs text-muted">${hint}</p>` : '') +
      `</div>`
    );
  }

  // ---- Nova não conformidade — porta o React qu/NcDialog ----
  // Prazo sugerido por severidade: quanto mais grave, menos tempo.
  const NC_DUE_BY_SEVERITY = { critica: 15, alta: 30, media: 45, baixa: 60 };
  const NC_ORIGINS = ['processo', 'cliente', 'fornecedor', 'auditoria', 'publico'];
  const NC_SEVERITIES = ['baixa', 'media', 'alta', 'critica'];

  function openNcDialog() {
    const st = QU.get();
    const processes = st.processes;
    const people = st.people;

    function optionsOf(list, labelFn) {
      return list.map((item) => `<option value="${item.id}">${esc(labelFn(item))}</option>`).join('');
    }

    const body =
      `<form id="nc-form" class="space-y-4">` +
      field(
        t('ncs.title'),
        'nc-title',
        `<input id="nc-title" placeholder="${esc(t('ncs.titlePlaceholder'))}" class="${control}"/>`
      ) +
      `<div data-nc-title-error></div>` +
      field(
        t('ncs.description'),
        'nc-desc',
        `<textarea id="nc-desc" rows="3" placeholder="${esc(t('ncs.descriptionPlaceholder'))}" class="${control}"></textarea>`
      ) +
      `<div data-nc-desc-error></div>` +
      `<div class="grid gap-4 sm:grid-cols-2">` +
      field(t('ncs.process'), 'nc-process', `<select id="nc-process" class="${control}">${optionsOf(processes, (p) => p.name)}</select>`) +
      field(
        t('ncs.origin'),
        'nc-origin',
        `<select id="nc-origin" class="${control}">${NC_ORIGINS.map((o) => `<option value="${o}">${esc(t('origins.' + o))}</option>`).join('')}</select>`
      ) +
      field(
        t('ncs.severity'),
        'nc-severity',
        `<select id="nc-severity" class="${control}">${NC_SEVERITIES.map(
          (s) => `<option value="${s}" ${s === 'media' ? 'selected' : ''}>${esc(t('severities.' + s))}</option>`
        ).join('')}</select>`,
        `<span data-nc-due-hint>${esc(t('ncs.dueHint', { count: NC_DUE_BY_SEVERITY.media }))}</span>`
      ) +
      field(t('ncs.openedBy'), 'nc-owner', `<select id="nc-owner" class="${control}">${optionsOf(people, (p) => p.name)}</select>`) +
      `</div>` +
      `<div class="grid gap-4 sm:grid-cols-2">` +
      field(t('ncs.location'), 'nc-location', `<input id="nc-location" placeholder="${esc(t('ncs.locationPlaceholder'))}" class="${control}"/>`) +
      field(t('ncs.evidence'), 'nc-evidence', `<input id="nc-evidence" placeholder="${esc(t('ncs.evidencePlaceholder'))}" class="${control}"/>`) +
      `</div></form>`;

    mountDialog({
      title: t('ncs.newTitle'),
      subtitle: t('ncs.newSubtitle'),
      size: 'xl',
      body,
      footer: cancelButton() + submitButton('nc-form', t('ncs.open')),
      onMount(api) {
        const form = api.$('#nc-form');
        const severitySelect = api.$('#nc-severity');
        severitySelect.addEventListener('change', () => {
          const hint = api.$('[data-nc-due-hint]');
          if (hint) hint.textContent = t('ncs.dueHint', { count: NC_DUE_BY_SEVERITY[severitySelect.value] });
        });

        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const title = api.$('#nc-title').value;
          const description = api.$('#nc-desc').value;
          const titleInvalid = title.trim().length < 5;
          const descInvalid = description.trim().length < 10;
          api.$('[data-nc-title-error]').innerHTML = titleInvalid ? errorBox(t('validation.min', { count: 5 })) : '';
          api.$('[data-nc-desc-error]').innerHTML = descInvalid ? errorBox(t('validation.min', { count: 10 })) : '';
          if (titleInvalid || descInvalid) return;

          const severity = severitySelect.value;
          const nc = QU.openNc({
            title: title.trim(),
            description: description.trim(),
            processId: Number(api.$('#nc-process').value),
            origin: api.$('#nc-origin').value,
            severity,
            location: api.$('#nc-location').value.trim(),
            evidence: api.$('#nc-evidence').value.trim(),
            openedById: Number(api.$('#nc-owner').value),
            anonymous: false,
            dueInDays: NC_DUE_BY_SEVERITY[severity],
          });
          notify(t('ncs.created', { code: nc.code }), 'success');
          closeDialog();
          if (SHELL === 'app') {
            updateSidebar();
            updateTopbar();
          }
          rerender();
        });
      },
    });
  }

  // ---- Casca de autenticação — porta o React AuthShell ----
  function authShell(title, subtitle, inner, footer) {
    return (
      `<div class="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-brand-50 via-white to-brand-100 px-4 py-10 dark:from-gray-900 dark:via-gray-dark dark:to-gray-900">` +
      `<div class="pointer-events-none absolute inset-0 overflow-hidden"><div class="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-500/10"></div><div class="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-warning-100/60 blur-3xl dark:bg-brand-700/10"></div></div>` +
      `<div class="relative w-full max-w-md"><div class="mb-6 flex flex-col items-center">` +
      `<a href="index.html" class="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-theme-md">${icon(
        'shield-check',
        { size: 26 }
      )}</a>` +
      `<h1 class="mt-5 text-title-sm font-bold text-heading">${title}</h1>` +
      `<p class="mt-2 text-center text-sm text-muted">${subtitle}</p></div>` +
      `<div class="surface-card rounded-2xl border p-6 shadow-theme-md md:p-8">${inner}</div>` +
      (footer ? `<p class="mt-6 text-center text-sm text-muted">${footer}</p>` : '') +
      `<p class="mt-6 text-center text-xs text-muted"><a href="index.html" class="hover:text-brand-500">← ${t(
        'brand'
      )}</a></p></div></div>`
    );
  }

  // ============================================================
  // Chrome: navbar / rodapé públicos
  // ============================================================
  const PUBLIC_LINKS = [
    { href: 'index.html', key: 'nav.home' },
    { href: 'certificacoes.html', key: 'nav.certifications' },
    { href: 'politica.html', key: 'nav.policy' },
    { href: 'contato.html', key: 'nav.contact' },
  ];

  function here() {
    return window.location.pathname.split('/').pop() || 'index.html';
  }

  function renderPublicNavbar() {
    const dark = UIState.get().darkMode;
    const isAuth = Auth.isAuthenticated();
    const page = here();

    const linkCls = (active) =>
      `rounded-lg px-3 py-2 text-sm font-medium transition ${
        active ? 'text-brand-600 dark:text-brand-400' : 'text-body hover:text-heading'
      }`;

    const links = PUBLIC_LINKS.map((l) => `<a href="${l.href}" class="${linkCls(page === l.href)}">${t(l.key)}</a>`).join('');
    const mobileLinks = PUBLIC_LINKS.map(
      (l) => `<a href="${l.href}" class="rounded-lg px-3 py-2.5 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800">${t(l.key)}</a>`
    ).join('');

    const account = isAuth
      ? `<a href="app.html" class="hidden h-10 items-center rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600 sm:flex">${t(
          'nav.dashboard'
        )}</a>`
      : `<a href="login.html" class="hidden h-10 items-center rounded-lg border border-themed px-4 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800 sm:flex">${t(
          'nav.login'
        )}</a>` +
        `<a href="reportar.html" class="hidden h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600 sm:flex">${icon(
          'alert-circle',
          { size: 16 }
        )}${t('nav.report')}</a>`;

    const mobileAccount = isAuth
      ? `<a href="app.html" class="flex h-11 items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white">${t(
          'nav.dashboard'
        )}</a>`
      : `<a href="login.html" class="flex h-11 items-center justify-center rounded-lg border border-themed text-sm font-medium text-body">${t(
          'nav.login'
        )}</a>` +
        `<a href="reportar.html" class="flex h-11 items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white">${t(
          'nav.report'
        )}</a>`;

    return (
      `<div class="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">` +
      `<a href="index.html" class="flex min-w-0 items-center gap-2.5"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-white shadow-theme-md">${icon(
        'shield-check',
        { size: 18 }
      )}</span><span class="truncate text-lg font-bold text-heading">${t('brand')}</span></a>` +
      `<nav class="ml-6 hidden items-center gap-1 lg:flex">${links}</nav>` +
      `<div class="ml-auto flex items-center gap-1 sm:gap-2">` +
      `<button type="button" data-action="toggle-dark" aria-label="${esc(
        t('common.theme')
      )}" class="flex h-10 w-10 items-center justify-center rounded-full border border-themed text-body transition hover:bg-gray-50 dark:hover:bg-gray-800">${icon(
        dark ? 'sun' : 'moon',
        { size: 18 }
      )}</button>` +
      langDropdown('qu-lang') +
      account +
      `<button type="button" data-action="toggle-mobile-menu" class="flex h-10 w-10 items-center justify-center rounded-lg text-body lg:hidden" aria-label="Menu">${icon(
        'menu',
        { size: 22 }
      )}</button>` +
      `</div></div>` +
      `<div id="qu-mobile-menu" class="surface-card border-t border-themed lg:hidden hidden"><nav class="flex flex-col gap-1 px-4 py-4 sm:px-6">` +
      mobileLinks +
      `<div class="mt-2 flex flex-col gap-2 border-t border-themed pt-3">${mobileAccount}</div></nav></div>`
    );
  }

  function renderPublicFooter() {
    const org = QU.get().organization;
    const certifications = QU.get().certifications;
    const year = new Date().getFullYear();
    const links = [
      { href: 'index.html', key: 'nav.home' },
      { href: 'certificacoes.html', key: 'nav.certifications' },
      { href: 'politica.html', key: 'nav.policy' },
      { href: 'reportar.html', key: 'nav.report' },
      { href: 'contato.html', key: 'nav.contact' },
    ]
      .map((l) => `<a href="${l.href}" class="text-muted transition hover:text-brand-600">${t(l.key)}</a>`)
      .join('');
    const certBadges = certifications
      .map(
        (c) =>
          `<span class="inline-flex items-center gap-1.5 rounded-full border border-themed px-3 py-1 text-xs text-muted">${icon(
            'award',
            { size: 13, className: 'text-brand-500' }
          )}${esc(c.standard)}</span>`
      )
      .join('');
    const social = ['linkedin', 'globe', 'mail']
      .map(
        (name) =>
          `<a href="#" aria-label="${name}" class="flex h-9 w-9 items-center justify-center rounded-full border border-themed text-muted transition hover:text-brand-500">${icon(
            name,
            { size: 16 }
          )}</a>`
      )
      .join('');

    return (
      `<div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">` +
      `<div class="flex flex-col items-start justify-between gap-8 lg:flex-row">` +
      `<div class="max-w-sm"><a href="index.html" class="flex items-center gap-2.5"><span class="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white">${icon(
        'shield-check',
        { size: 18 }
      )}</span><span class="text-lg font-bold text-heading">${t('brand')}</span></a>` +
      `<p class="mt-4 text-sm text-muted">${t('landing.footer.tagline')}</p>` +
      `<p class="mt-3 text-xs text-muted">${esc(org.name)} · ${esc(org.unit)}</p></div>` +
      `<div class="flex flex-wrap gap-x-10 gap-y-2 text-sm">${links}</div></div>` +
      `<div class="mt-8 flex flex-wrap gap-2">${certBadges}</div>` +
      `<div class="mt-10 flex flex-col items-center justify-between gap-4 border-t border-themed pt-6 sm:flex-row">` +
      `<p class="text-xs text-muted">© ${year} ${t('brand')}. ${t('landing.footer.rights')}</p>` +
      `<div class="flex items-center gap-3">${social}</div></div></div>`
    );
  }

  // ============================================================
  // Chrome: sidebar / topbar / rodapé do SGQ
  // ============================================================
  const APP_SECTIONS = [
    {
      titleKey: 'appNav.qualitySection',
      items: [
        { href: 'app.html', labelKey: 'appNav.dashboard', icon: 'dashboard' },
        { href: 'app-ncs.html', labelKey: 'appNav.ncs', icon: 'alert-triangle', badge: 'openNcs' },
        { href: 'app-auditorias.html', labelKey: 'appNav.audits', icon: 'clipboard-check' },
      ],
    },
    {
      titleKey: 'appNav.systemSection',
      items: [
        { href: 'app-documentos.html', labelKey: 'appNav.docs', icon: 'file-text' },
        { href: 'app-indicadores.html', labelKey: 'appNav.indicators', icon: 'target' },
        { href: 'app-treinamentos.html', labelKey: 'appNav.trainings', icon: 'graduation' },
      ],
    },
    {
      titleKey: 'appNav.settingsSection',
      items: [{ href: 'app-configuracoes.html', labelKey: 'appNav.settings', icon: 'settings' }],
    },
  ];

  function renderSidebar() {
    const collapsed = UIState.get().sidebarCollapsed;
    let page = here();
    if (page === 'app-nc.html') page = 'app-ncs.html';
    const ncs = QU.get().ncs;
    const open = Q.openNcs(ncs).length;
    const late = Q.lateActionCount(ncs);

    const navCls = (active) =>
      `group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
        collapsed ? 'justify-center' : ''
      } ${active ? 'is-sidebar-active' : 'is-sidebar-inactive'}`;

    const sections = APP_SECTIONS.map(
      (section) =>
        `<nav>${
          collapsed ? '' : `<h3 class="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider">${t(section.titleKey)}</h3>`
        }<ul class="flex flex-col gap-1">${section.items
          .map((item) => {
            const active = item.href === page;
            const count =
              !collapsed && item.badge === 'openNcs' && open > 0
                ? `<span class="rounded-full bg-error-500 px-2 py-0.5 text-[11px] font-semibold text-white">${open}</span>`
                : '';
            return `<li><a href="${item.href}" class="${navCls(active)}" ${
              collapsed ? `title="${esc(t(item.labelKey))}"` : ''
            }>${icon(item.icon, { size: 20 })}${
              collapsed ? '' : `<span class="min-w-0 flex-1 truncate">${t(item.labelKey)}</span>${count}`
            }</a></li>`;
          })
          .join('')}</ul></nav>`
    ).join('');

    return (
      `<div class="flex items-center pt-7 pb-6 ${collapsed ? 'justify-center' : 'justify-between'}">` +
      `<a href="app.html" class="flex items-center gap-2.5"><span class="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-white shadow-theme-sm">${icon(
        'shield-check',
        { size: 18 }
      )}</span>${collapsed ? '' : `<span data-brand-text class="text-lg font-semibold">${t('brand')}</span>`}</a>` +
      (collapsed
        ? ''
        : `<button type="button" data-action="toggle-sidebar" class="is-sidebar-inactive hidden h-8 w-8 items-center justify-center rounded-lg border border-themed lg:flex" title="${esc(
            t('appNav.collapse')
          )}">${icon('chevron-right', { size: 14, className: 'rotate-180' })}</button>`) +
      `</div>` +
      `<div class="flex flex-col gap-5 overflow-y-auto no-scrollbar pb-4">${sections}</div>` +
      `<div class="mt-auto space-y-3 border-t border-themed py-4">` +
      (collapsed
        ? ''
        : `<div class="rounded-xl bg-brand-50 p-4 dark:bg-brand-500/10"><p class="text-xs font-medium text-muted">${t(
            'appNav.alertTitle'
          )}</p><p class="mt-0.5 text-sm font-semibold text-heading">${t('appNav.lateActions', {
            count: late,
          })}</p>` +
          `<a href="app-ncs.html" class="mt-3 flex h-9 w-full items-center justify-center rounded-lg bg-brand-500 text-xs font-medium text-white transition hover:bg-brand-600">${t(
            'appNav.openNcs'
          )}</a></div>`) +
      `<button type="button" data-action="logout" class="${navCls(false)} w-full" ${
        collapsed ? `title="${esc(t('appNav.logout'))}"` : ''
      }>${icon('logout', { size: 20 })}${collapsed ? '' : `<span>${t('appNav.logout')}</span>`}</button>` +
      `</div>`
    );
  }

  /** As pendências do sino saem dos mesmos cálculos das telas — nada de lista fixa. */
  function topbarAlerts() {
    const st = QU.get();
    const now = new Date();
    const late = Q.pendingActions(st.ncs, now).filter((r) => r.late);
    const review = Q.docsToReview(st.docs, now);
    const rows = [];
    late.slice(0, 3).forEach((row) => {
      rows.push({
        text: esc(row.nc.code) + ' — ' + esc(row.action.what),
        hint: t('actions.lateBy', { count: -row.daysLeft }),
        href: 'app-nc.html?id=' + row.nc.id,
        tone: 'error',
      });
    });
    review.slice(0, 2).forEach((doc) => {
      rows.push({
        text: esc(doc.code) + ' — ' + esc(doc.title),
        hint: t('docs.reviewDue'),
        href: 'app-documentos.html',
        tone: 'warning',
      });
    });
    return rows;
  }

  function renderTopbar() {
    const dark = UIState.get().darkMode;
    const user = Auth.getUser();
    const initials = user ? initialsOf(user.name) : '?';
    const alerts = topbarAlerts();

    const notifs = alerts.length
      ? `<ul class="max-h-72 divide-y divide-[color:var(--tx-border)] overflow-y-auto">${alerts
          .map(
            (a) =>
              `<li><a href="${a.href}" class="flex gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800"><span class="mt-1.5 flex h-2 w-2 shrink-0 rounded-full ${
                a.tone === 'error' ? 'bg-error-500' : 'bg-warning-500'
              }"></span><div class="min-w-0 flex-1"><p class="truncate text-sm font-medium text-heading">${a.text}</p><p class="text-xs text-muted">${a.hint}</p></div></a></li>`
          )
          .join('')}</ul>`
      : `<p class="px-4 py-6 text-center text-sm text-muted">${t('appNav.noAlerts')}</p>`;

    return (
      `<div class="flex flex-grow items-center justify-between gap-4 px-4 py-3 md:px-6 2xl:px-10">` +
      `<div class="flex items-center gap-3">` +
      `<button type="button" data-action="toggle-sidebar-responsive" class="flex h-10 w-10 items-center justify-center rounded-lg border border-themed text-muted hover:bg-gray-50 dark:hover:bg-gray-800" aria-label="${esc(
        t('appNav.toggleSidebar')
      )}">${icon('menu', { size: 20 })}</button>` +
      `<button type="button" data-action="open-nc-dialog" class="hidden h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600 sm:flex">${icon(
        'plus',
        { size: 18 }
      )}${t('ncs.open')}</button>` +
      `</div>` +
      `<div class="flex items-center gap-2">` +
      langDropdown('qu-app-lang') +
      `<button type="button" data-action="toggle-dark" class="flex h-10 w-10 items-center justify-center rounded-full border border-themed text-muted hover:bg-gray-50 dark:hover:bg-gray-800" aria-label="${esc(
        t('common.theme')
      )}">${icon(dark ? 'sun' : 'moon', { size: 18 })}</button>` +
      `<div class="relative" id="qu-notif"><button type="button" data-action="toggle-menu" data-menu="#qu-notif-menu" class="relative flex h-10 w-10 items-center justify-center rounded-full border border-themed text-muted hover:bg-gray-50 dark:hover:bg-gray-800" aria-label="${esc(
        t('appNav.notifications')
      )}">${icon('bell', { size: 18 })}${
        alerts.length
          ? `<span class="absolute top-1.5 right-1.5 flex h-2 w-2"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-error-400 opacity-75"></span><span class="relative inline-flex h-2 w-2 rounded-full bg-error-500"></span></span>`
          : ''
      }</button>` +
      `<div id="qu-notif-menu" class="surface-card absolute right-0 mt-3 w-80 max-w-[calc(100vw-2rem)] rounded-xl border shadow-theme-lg hidden z-50">` +
      `<div class="flex items-center justify-between gap-2 border-b border-themed px-4 py-3"><p class="text-sm font-semibold text-heading">${t(
        'appNav.notifications'
      )}</p><span class="text-xs text-muted">${t('appNav.alertCount', { count: alerts.length })}</span></div>` +
      notifs +
      `</div></div>` +
      `<div class="relative" id="qu-profile"><button type="button" data-action="toggle-menu" data-menu="#qu-profile-menu" class="ml-1 flex items-center gap-3"><span class="hidden text-right lg:block"><span class="block text-sm font-medium text-heading">${esc(
        (user && user.name) || t('common.guest')
      )}</span><span class="block text-xs text-muted">${esc(
        (user && user.role) || '—'
      )}</span></span><span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-500 font-semibold text-white">${esc(
        initials
      )}</span>${icon('chevron-down', { size: 16, className: 'text-muted' })}</button>` +
      `<div id="qu-profile-menu" class="surface-card absolute right-0 mt-3 w-56 rounded-xl border shadow-theme-lg hidden z-50"><div class="border-b border-themed px-4 py-3"><p class="truncate text-sm font-medium text-heading">${esc(
        (user && user.name) || t('common.guest')
      )}</p><p class="truncate text-xs text-muted">${esc((user && user.email) || '')}</p></div>` +
      `<ul class="py-1"><li><a href="app-configuracoes.html" class="flex items-center gap-2 px-4 py-2 text-sm text-body hover:bg-gray-50 dark:hover:bg-gray-800">${icon(
        'settings',
        { size: 16 }
      )} ${t('appNav.settings')}</a></li>` +
      `<li><a href="index.html" class="flex items-center gap-2 px-4 py-2 text-sm text-body hover:bg-gray-50 dark:hover:bg-gray-800">${icon(
        'globe',
        { size: 16 }
      )} ${t('appNav.viewSite')}</a></li></ul>` +
      `<div class="border-t border-themed py-1"><button type="button" data-action="logout" class="flex w-full items-center gap-2 px-4 py-2 text-sm text-error-600 hover:bg-error-50 dark:hover:bg-error-500/10">${icon(
        'logout',
        { size: 16 }
      )} ${t('appNav.logout')}</button></div></div></div>` +
      `</div></div>`
    );
  }

  function renderAppFooter() {
    const year = new Date().getFullYear();
    return (
      `<div class="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">` +
      `<p class="text-xs text-muted">© ${year} ${t('brand')}. ${t('landing.footer.rights')}</p>` +
      `<div class="flex items-center gap-4 text-xs text-muted"><a href="politica.html" class="hover:text-brand-500">${t(
        'nav.policy'
      )}</a><a href="certificacoes.html" class="hover:text-brand-500">${t(
        'nav.certifications'
      )}</a><a href="reportar.html" class="hover:text-brand-500">${t('nav.report')}</a></div></div>`
    );
  }

  // ============================================================
  // Banner de cookies + toasts
  // ============================================================
  function renderCookieBanner() {
    const ui = UIState.get();
    if (!ui.showCookieBanner) return '';
    return (
      `<div class="fixed inset-x-0 bottom-0 z-[60] p-4">` +
      `<div class="surface-card mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border p-5 shadow-theme-xl sm:flex-row sm:items-center">` +
      `<span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">${icon(
        'cookie',
        { size: 22 }
      )}</span>` +
      `<div class="flex-1"><p class="text-sm font-semibold text-heading">${t('cookie.title')}</p>` +
      `<p class="mt-0.5 text-xs text-muted">${t(
        'cookie.desc'
      )} <a href="#" class="font-medium text-brand-500 hover:text-brand-600">${t('cookie.policy')}</a></p></div>` +
      `<div class="flex shrink-0 items-center gap-2">` +
      `<button type="button" data-action="decline-cookies" class="focus-ring rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800">${t(
        'cookie.decline'
      )}</button>` +
      `<button type="button" data-action="accept-cookies" class="focus-ring rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-600">${t(
        'cookie.accept'
      )}</button>` +
      `</div></div></div>`
    );
  }

  function updateCookieBanner() {
    const el = document.getElementById('qu-cookie');
    if (el) el.innerHTML = renderCookieBanner();
  }

  const TOAST_STYLES = {
    success: { border: 'border-success-200 dark:border-success-500/30', icon: 'check', color: 'text-success-500' },
    error: { border: 'border-error-200 dark:border-error-500/30', icon: 'x', color: 'text-error-500' },
    warning: { border: 'border-warning-200 dark:border-warning-500/30', icon: 'bell', color: 'text-warning-500' },
    info: { border: 'border-blue-light-200 dark:border-blue-light-500/30', icon: 'bell', color: 'text-blue-light-500' },
  };

  function notify(message, type, duration) {
    type = type || 'info';
    duration = duration || 4000;
    const s = TOAST_STYLES[type] || TOAST_STYLES.info;
    const stack = document.getElementById('qu-toast-stack');
    if (!stack) {
      console.log('[notify]', message);
      return;
    }
    const el = document.createElement('div');
    el.className =
      'pointer-events-auto flex w-80 max-w-[calc(100vw-2rem)] items-start gap-3 rounded-lg border bg-white p-4 shadow-theme-md dark:bg-gray-dark ' +
      s.border;
    el.innerHTML =
      '<span class="' + s.color + '">' + icon(s.icon, { size: 20 }) + '</span>' +
      '<div class="min-w-0 flex-1"><p class="text-sm font-medium text-heading">' + esc(message) + '</p></div>' +
      '<button type="button" class="shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">' +
      icon('x', { size: 16 }) +
      '</button>';
    el.querySelector('button').addEventListener('click', () => el.remove());
    stack.appendChild(el);
    setTimeout(() => el.remove(), duration);
  }

  // ============================================================
  // Atualização do DOM
  // ============================================================
  function updateNavbar() {
    const el = document.getElementById('qu-navbar');
    if (el) el.innerHTML = renderPublicNavbar();
  }
  function updateFooter() {
    const el = document.getElementById('qu-footer');
    if (el) el.innerHTML = renderPublicFooter();
  }
  function updateSidebar() {
    const el = document.getElementById('qu-sidebar');
    if (!el) return;
    el.style.width = UIState.get().sidebarCollapsed ? '90px' : '280px';
    el.innerHTML = renderSidebar();
  }
  function updateTopbar() {
    const el = document.getElementById('qu-topbar');
    if (el) el.innerHTML = renderTopbar();
  }
  function updateAppFooter() {
    const el = document.getElementById('qu-app-footer');
    if (el) el.innerHTML = renderAppFooter();
  }
  function updateSidebarMobile() {
    const el = document.getElementById('qu-sidebar');
    const overlay = document.getElementById('qu-sidebar-overlay');
    if (!el) return;
    const open = UIState.get().sidebarMobileOpen;
    el.classList.toggle('translate-x-0', open);
    el.classList.toggle('-translate-x-full', !open);
    if (overlay) overlay.classList.toggle('hidden', !open);
  }

  // Navbar pública: fundo sólido só depois de rolar (espelha o React). O
  // listener de scroll vive no `window`, que sobrevive a todo re-render — por
  // isso a guarda `scrollBound`: sem ela, cada re-render de i18n/tema
  // acumularia mais um listener e o efeito piscaria cada vez mais forte.
  let scrollBound = false;
  function bindNavbarScroll() {
    const header = document.getElementById('qu-navbar');
    if (!header) return;
    const onScroll = () => {
      const scrolled = window.scrollY > 8;
      header.classList.toggle('surface-header', scrolled);
      header.classList.toggle('border-themed', scrolled);
      header.classList.toggle('backdrop-blur', scrolled);
      header.classList.toggle('border-transparent', !scrolled);
      header.classList.toggle('bg-transparent', !scrolled);
    };
    onScroll();
    if (scrollBound) return;
    scrollBound = true;
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ============================================================
  // Delegação de eventos
  // ============================================================
  function closeAllMenus(except) {
    document.querySelectorAll('[id$="-menu"]').forEach((m) => {
      if (m !== except) m.classList.add('hidden');
    });
  }

  function handleClick(e) {
    const trigger = e.target.closest('[data-action], [data-tab]');

    if (
      !trigger ||
      ((trigger.getAttribute('data-action') || '').indexOf('toggle-menu') === -1 &&
        trigger.getAttribute('data-action') !== 'toggle-lang')
    ) {
      closeAllMenus();
    }
    if (!trigger) return;

    // ---- Abas: só troca o painel visível ----
    if (trigger.hasAttribute('data-tab')) {
      const wrap = trigger.closest('[data-tabs]');
      if (!wrap) return;
      const index = Number(trigger.getAttribute('data-tab'));
      wrap.querySelectorAll('[data-tab]').forEach((btn) => {
        const active = Number(btn.getAttribute('data-tab')) === index;
        btn.setAttribute('aria-selected', String(active));
        btn.classList.toggle('border-brand-500', active);
        btn.classList.toggle('text-brand-600', active);
        btn.classList.toggle('dark:text-brand-400', active);
        btn.classList.toggle('border-transparent', !active);
        btn.classList.toggle('text-muted', !active);
        btn.classList.toggle('hover:border-gray-300', !active);
        btn.classList.toggle('hover:text-body', !active);
        btn.classList.toggle('dark:hover:border-gray-700', !active);
      });
      wrap.querySelectorAll('[data-tab-panel]').forEach((panel) => {
        panel.classList.toggle('hidden', Number(panel.getAttribute('data-tab-panel')) !== index);
      });
      if (typeof global.onTabChange === 'function') global.onTabChange(index, wrap);
      return;
    }

    const action = trigger.getAttribute('data-action');

    switch (action) {
      case 'toggle-dark':
        UIState.toggleDarkMode();
        if (SHELL === 'public') {
          updateNavbar();
          bindNavbarScroll();
        } else if (SHELL === 'app') updateTopbar();
        if (typeof global.onThemeChange === 'function') setTimeout(global.onThemeChange, 50);
        break;
      case 'toggle-lang':
      case 'toggle-menu': {
        e.stopPropagation();
        const sel = trigger.getAttribute('data-menu');
        const menu = sel && document.querySelector(sel);
        closeAllMenus(menu);
        if (menu) menu.classList.toggle('hidden');
        break;
      }
      case 'set-lang':
        e.stopPropagation();
        closeAllMenus();
        if (global.I18n) global.I18n.setLang(trigger.getAttribute('data-lang'));
        break;
      case 'toggle-mobile-menu': {
        const menu = document.getElementById('qu-mobile-menu');
        if (!menu) break;
        menu.classList.toggle('hidden');
        const svg = trigger.querySelector('svg');
        if (svg) svg.outerHTML = icon(menu.classList.contains('hidden') ? 'menu' : 'x', { size: 22 });
        break;
      }
      case 'toggle-sidebar':
        UIState.toggleSidebar();
        updateSidebar();
        break;
      case 'toggle-sidebar-responsive':
        if (window.innerWidth < 1024) UIState.toggleSidebarMobile();
        else {
          UIState.toggleSidebar();
          updateSidebar();
        }
        break;
      case 'close-sidebar-mobile':
        UIState.toggleSidebarMobile(false);
        break;
      case 'logout':
        Auth.logout();
        window.location.href = 'login.html';
        break;
      case 'accept-cookies':
        UIState.acceptCookies();
        updateCookieBanner();
        break;
      case 'decline-cookies':
        UIState.declineCookies();
        updateCookieBanner();
        break;
      case 'open-cookie-banner':
        UIState.openCookieBanner();
        updateCookieBanner();
        break;

      // ---- Ação de domínio disponível em toda página do SGQ ----
      case 'open-nc-dialog':
        openNcDialog();
        break;
    }
  }

  // ============================================================
  // Init
  // ============================================================
  function buildPublicShell(inner) {
    return (
      `<div class="flex min-h-screen flex-col overflow-x-hidden" style="background-color:var(--tx-body-bg)">` +
      `<header id="qu-navbar" class="sticky top-0 z-40 border-b transition-colors"></header>` +
      `<main id="qu-main" class="flex-1">${inner}</main>` +
      `<footer id="qu-footer" class="border-t border-themed surface-card"></footer>` +
      `<div id="qu-cookie"></div>` +
      `<div id="qu-toast-stack" class="pointer-events-none fixed top-4 right-4 z-[100] flex flex-col gap-2"></div>` +
      `</div>`
    );
  }

  function buildAppShell(inner) {
    return (
      `<div class="flex h-screen overflow-hidden" style="background-color:var(--tx-body-bg)">` +
      `<aside id="qu-sidebar" class="surface-sidebar fixed left-0 top-0 z-50 flex h-screen flex-col overflow-y-hidden border-r px-4 transition-transform duration-300 -translate-x-full lg:static lg:translate-x-0" style="width:280px"></aside>` +
      `<div id="qu-sidebar-overlay" class="fixed inset-0 z-40 bg-gray-900/50 lg:hidden hidden" data-action="close-sidebar-mobile"></div>` +
      `<div class="relative flex flex-1 flex-col overflow-x-hidden overflow-y-auto">` +
      `<header id="qu-topbar" class="surface-header sticky top-0 z-30 flex w-full border-b"></header>` +
      `<main class="flex-1"><div class="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10">${inner}</div></main>` +
      `<footer id="qu-app-footer" class="surface-header border-t px-4 py-4 md:px-6 2xl:px-10"></footer>` +
      `</div>` +
      `<div id="qu-cookie"></div>` +
      `<div id="qu-toast-stack" class="pointer-events-none fixed top-4 right-4 z-[100] flex flex-col gap-2"></div>` +
      `</div>`
    );
  }

  function buildBlankShell(inner) {
    return (
      `<div class="overflow-x-hidden">` +
      inner +
      `<div id="qu-toast-stack" class="pointer-events-none fixed top-4 right-4 z-[100] flex flex-col gap-2"></div></div>`
    );
  }

  function rerender() {
    if (typeof global.renderPage === 'function') global.renderPage();
  }

  function init() {
    const app = document.getElementById('app');
    if (!app) return;

    if (SHELL === 'app' || document.body.getAttribute('data-guard') === 'true') {
      if (!Auth.requireAuth()) return;
    }

    const inner = app.innerHTML;
    if (SHELL === 'app') app.outerHTML = buildAppShell(inner);
    else if (SHELL === 'blank') app.outerHTML = buildBlankShell(inner);
    else app.outerHTML = buildPublicShell(inner);

    global.UIToast = notify;
    global.notify = notify;

    const renderChrome = () => {
      if (SHELL === 'public') {
        updateNavbar();
        bindNavbarScroll();
        updateFooter();
        updateCookieBanner();
      } else if (SHELL === 'app') {
        updateSidebar();
        updateTopbar();
        updateAppFooter();
        updateSidebarMobile();
        updateCookieBanner();
      }
    };
    renderChrome();

    document.addEventListener('i18n:changed', () => {
      renderChrome();
      rerender();
    });

    UIState.subscribe(() => {
      if (SHELL === 'app') updateSidebarMobile();
    });

    // A sidebar e o sino acompanham o store: contador de NC aberta e alerta.
    if (SHELL === 'app') {
      QU.subscribe(() => {
        updateSidebar();
        updateTopbar();
      });
    }

    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      closeAllMenus();
      if (dialogOpen()) closeDialog();
      if (UIState.get().sidebarMobileOpen) UIState.toggleSidebarMobile(false);
    });

    // O banner de cookies aparece na primeira visita do site público (sem
    // escolha registrada). A operação não mostra banner, igual ao React.
    if (SHELL === 'public' && !UIState.get().cookiesAccepted) {
      setTimeout(() => {
        UIState.openCookieBanner();
        updateCookieBanner();
      }, 800);
    }

    if (global.I18n) global.I18n.whenReady(rerender);
    else rerender();
  }

  // Helpers expostos para as páginas.
  global.UI = {
    t,
    tArr,
    lang,
    esc,
    setTitle,
    control,
    fmtNumber,
    fmtDate,
    fmtDateTime,
    fmtTime,
    fmtIndicator,
    fmtMonth,
    fmtMonthLong,
    icon,
    notify,
    badge,
    avatar,
    initialsOf,
    ncStatusPill,
    severityPill,
    originBadge,
    actionKindBadge,
    causeBadge,
    lateBadge,
    docStatusPill,
    reviewStatePill,
    resultPill,
    auditStatePill,
    indicatorStatePill,
    directionBadge,
    trainingStatePill,
    NC_STATUS_ICON,
    ORIGIN_ICON,
    CAUSE_ICON,
    RESULT_ICON,
    TRAINING_ICON,
    TRAINING_CELL_CLASS,
    kpiCard,
    emptyState,
    breadcrumb,
    pageHeader,
    switchToggle,
    filterBar,
    filterSelect,
    tabs,
    chart,
    authShell,
    field,
    errorBox,
    cancelButton,
    submitButton,
    mountDialog,
    closeDialog,
    openNcDialog,
    rerender,
  };

  global.Layout = {
    init,
    updateNavbar,
    updateFooter,
    updateSidebar,
    updateTopbar,
    updateCookieBanner,
  };

  if (document.getElementById('app')) init();
  else document.addEventListener('DOMContentLoaded', init);
})(window);
