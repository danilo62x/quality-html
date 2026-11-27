/* ===== Regras do SGQ — porta o React src/data/query.ts =====
   Único lugar onde moram as regras do sistema de gestão da qualidade: status
   da NC derivado do preenchimento, ação atrasada, gate de eficácia, próxima
   revisão de documento, estado do indicador respeitando a direção da meta,
   auditoria -> NC vinculada e vencimento de treinamento. Nada aqui lê a store
   nem o mock: são funções puras, então a mesma conta vale na tela, no gráfico
   e no KPI. Gerado a partir do TypeScript original com esbuild (--loader=ts),
   removendo só a camada de tipos — a lógica é idêntica, linha por linha. */
var Query = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  var query_tmp_exports = {};
  __export(query_tmp_exports, {
    EFFECTIVENESS_WAIT_DAYS: () => EFFECTIVENESS_WAIT_DAYS,
    NC_FLOW: () => NC_FLOW,
    REVIEW_WARN_DAYS: () => REVIEW_WARN_DAYS,
    SEVERITY_ORDER: () => SEVERITY_ORDER,
    TRAINING_WARN_DAYS: () => TRAINING_WARN_DAYS,
    actionLateDays: () => actionLateDays,
    addMonths: () => addMonths,
    allActionsDone: () => allActionsDone,
    answeredItems: () => answeredItems,
    auditById: () => auditById,
    auditComplete: () => auditComplete,
    auditProgress: () => auditProgress,
    auditState: () => auditState,
    auditTally: () => auditTally,
    auditsInMonth: () => auditsInMonth,
    auditsPlannedAhead: () => auditsPlannedAhead,
    bumpVersion: () => bumpVersion,
    causeComplete: () => causeComplete,
    cellState: () => cellState,
    countBySeverity: () => countBySeverity,
    countByStatus: () => countByStatus,
    daysUntil: () => daysUntil,
    deriveNcStatus: () => deriveNcStatus,
    docById: () => docById,
    docReviewDays: () => docReviewDays,
    docReviewState: () => docReviewState,
    docsByStatus: () => docsByStatus,
    docsToReview: () => docsToReview,
    effectivenessCheck: () => effectivenessCheck,
    filledWhys: () => filledWhys,
    formatIndicatorValue: () => formatIndicatorValue,
    formatMonthLabel: () => formatMonthLabel,
    formatMonthLong: () => formatMonthLong,
    hasCause: () => hasCause,
    indicatorById: () => indicatorById,
    indicatorState: () => indicatorState,
    indicatorStateOf: () => indicatorStateOf,
    indicatorTrend: () => indicatorTrend,
    isActionLate: () => isActionLate,
    isNcLate: () => isNcLate,
    isNcOpen: () => isNcOpen,
    lastActionDoneAt: () => lastActionDoneAt,
    lastValue: () => lastValue,
    lateActionCount: () => lateActionCount,
    lateActions: () => lateActions,
    matrixCell: () => matrixCell,
    monthKeyOf: () => monthKeyOf,
    ncAgeDays: () => ncAgeDays,
    ncAuthor: () => ncAuthor,
    ncById: () => ncById,
    ncByRef: () => ncByRef,
    ncNeed: () => ncNeed,
    ncStep: () => ncStep,
    ncsByProcess: () => ncsByProcess,
    ncsOfAudit: () => ncsOfAudit,
    ncsOfProcess: () => ncsOfProcess,
    nextReviewAt: () => nextReviewAt,
    nextWhyIndex: () => nextWhyIndex,
    onTargetCount: () => onTargetCount,
    onTargetRatio: () => onTargetRatio,
    openActions: () => openActions,
    openNcs: () => openNcs,
    pendingActions: () => pendingActions,
    peopleOfRole: () => peopleOfRole,
    peopleWithExpired: () => peopleWithExpired,
    personById: () => personById,
    personTraining: () => personTraining,
    personTrainingRows: () => personTrainingRows,
    processById: () => processById,
    processBySlug: () => processBySlug,
    requiredTrainings: () => requiredTrainings,
    roleById: () => roleById,
    severityRank: () => severityRank,
    slugify: () => slugify,
    trainingById: () => trainingById,
    trainingExpiry: () => trainingExpiry,
    trainingRequired: () => trainingRequired,
    trainingTally: () => trainingTally,
    whyEnabled: () => whyEnabled
  });
  var DAY = 864e5;
  function processById(list, id) {
    return list.find((p) => p.id === id);
  }
  function processBySlug(list, slug) {
    return list.find((p) => p.slug === slug);
  }
  function personById(list, id) {
    if (id === null) return void 0;
    return list.find((p) => p.id === id);
  }
  function roleById(list, id) {
    return list.find((r) => r.id === id);
  }
  function trainingById(list, id) {
    return list.find((t) => t.id === id);
  }
  function ncById(list, id) {
    return list.find((n) => n.id === id);
  }
  function ncByRef(list, ref) {
    const asNumber = Number(ref);
    if (!Number.isNaN(asNumber)) {
      const byId = list.find((n) => n.id === asNumber);
      if (byId) return byId;
    }
    const wanted = ref.toLowerCase();
    return list.find((n) => n.code.toLowerCase() === wanted);
  }
  function auditById(list, id) {
    if (id === null) return void 0;
    return list.find((a) => a.id === id);
  }
  function docById(list, id) {
    return list.find((d) => d.id === id);
  }
  function indicatorById(list, id) {
    return list.find((i) => i.id === id);
  }
  function slugify(value) {
    return value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }
  function daysUntil(iso, now = /* @__PURE__ */ new Date()) {
    const target = new Date(iso);
    target.setHours(0, 0, 0, 0);
    const today = new Date(now);
    today.setHours(0, 0, 0, 0);
    return Math.round((target.getTime() - today.getTime()) / DAY);
  }
  function addMonths(iso, months) {
    const d = new Date(iso);
    const day = d.getDate();
    d.setMonth(d.getMonth() + months);
    if (d.getDate() < day) d.setDate(0);
    return d.toISOString();
  }
  function monthKeyOf(iso) {
    const d = new Date(iso);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  }
  var LOCALE = { "pt-BR": "pt-BR", en: "en-US", es: "es-ES" };
  function formatMonthLabel(monthKey, lang = "pt-BR") {
    var _a;
    const [year, month] = monthKey.split("-").map(Number);
    const date = new Date(year, (month || 1) - 1, 1);
    return new Intl.DateTimeFormat((_a = LOCALE[lang]) != null ? _a : "pt-BR", { month: "short" }).format(date);
  }
  function formatMonthLong(monthKey, lang = "pt-BR") {
    var _a;
    const [year, month] = monthKey.split("-").map(Number);
    const date = new Date(year, (month || 1) - 1, 1);
    return new Intl.DateTimeFormat((_a = LOCALE[lang]) != null ? _a : "pt-BR", { month: "long", year: "numeric" }).format(date);
  }
  var NC_FLOW = ["aberta", "em-analise", "em-acao", "aguardando-eficacia", "encerrada"];
  function ncStep(status) {
    return Math.max(0, NC_FLOW.indexOf(status));
  }
  function filledWhys(nc) {
    return nc.whys.filter((w) => w.trim() !== "");
  }
  function hasCause(nc) {
    return nc.causeCategory !== null || filledWhys(nc).length > 0;
  }
  function causeComplete(nc) {
    return nc.causeCategory !== null && filledWhys(nc).length === 5;
  }
  function allActionsDone(nc) {
    return nc.actions.length > 0 && nc.actions.every((a) => a.doneAt !== null);
  }
  function openActions(nc) {
    return nc.actions.filter((a) => a.doneAt === null);
  }
  function deriveNcStatus(nc) {
    if (nc.effectiveness !== null && nc.effectiveness.ok) return "encerrada";
    if (nc.actions.length > 0) {
      if (!allActionsDone(nc)) return "em-acao";
      return nc.effectiveness !== null ? "em-acao" : "aguardando-eficacia";
    }
    if (hasCause(nc)) return "em-analise";
    return "aberta";
  }
  function ncNeed(nc) {
    const status = deriveNcStatus(nc);
    if (status === "encerrada") return { key: "done" };
    if (status === "aguardando-eficacia") return { key: "effectiveness" };
    if (status === "em-acao") {
      if (nc.effectiveness !== null && !nc.effectiveness.ok) return { key: "reopened" };
      return { key: "finishActions", count: openActions(nc).length };
    }
    if (status === "em-analise") return nc.actions.length === 0 ? { key: "actions" } : { key: "cause" };
    return { key: "cause" };
  }
  function whyEnabled(whys, index) {
    var _a;
    if (index === 0) return true;
    return ((_a = whys[index - 1]) != null ? _a : "").trim() !== "";
  }
  function nextWhyIndex(whys) {
    var _a;
    for (let i = 0; i < 5; i++) {
      if (((_a = whys[i]) != null ? _a : "").trim() === "") return i;
    }
    return -1;
  }
  function isActionLate(action, now = /* @__PURE__ */ new Date()) {
    return action.doneAt === null && daysUntil(action.dueAt, now) < 0;
  }
  function actionLateDays(action, now = /* @__PURE__ */ new Date()) {
    if (!isActionLate(action, now)) return 0;
    return -daysUntil(action.dueAt, now);
  }
  function lateActions(nc, now = /* @__PURE__ */ new Date()) {
    return nc.actions.filter((a) => isActionLate(a, now));
  }
  function pendingActions(ncs, now = /* @__PURE__ */ new Date()) {
    const rows = [];
    for (const nc of ncs) {
      for (const action of nc.actions) {
        if (action.doneAt !== null) continue;
        const daysLeft = daysUntil(action.dueAt, now);
        rows.push({ nc, action, daysLeft, late: daysLeft < 0 });
      }
    }
    return rows.sort((a, b) => a.daysLeft - b.daysLeft);
  }
  function lateActionCount(ncs, now = /* @__PURE__ */ new Date()) {
    return pendingActions(ncs, now).filter((r) => r.late).length;
  }
  var EFFECTIVENESS_WAIT_DAYS = 30;
  function lastActionDoneAt(nc) {
    const done = nc.actions.map((a) => a.doneAt).filter((d) => d !== null);
    if (done.length === 0) return null;
    return done.sort()[done.length - 1];
  }
  function effectivenessCheck(nc, now = /* @__PURE__ */ new Date()) {
    if (nc.actions.length === 0) return { can: false, reason: "noActions" };
    const pending = openActions(nc);
    if (pending.length > 0) {
      return {
        can: false,
        reason: "openActions",
        pending: pending.length,
        late: pending.filter((a) => isActionLate(a, now)).length
      };
    }
    const last = lastActionDoneAt(nc);
    const suggestedFrom = addMonths(last, 1);
    return { can: true, suggestedFrom, ripe: daysUntil(suggestedFrom, now) <= 0 };
  }
  function isNcOpen(nc) {
    return nc.status !== "encerrada";
  }
  function openNcs(ncs) {
    return ncs.filter(isNcOpen);
  }
  function isNcLate(nc, now = /* @__PURE__ */ new Date()) {
    return isNcOpen(nc) && daysUntil(nc.dueAt, now) < 0;
  }
  var SEVERITY_ORDER = ["critica", "alta", "media", "baixa"];
  function severityRank(severity) {
    return SEVERITY_ORDER.indexOf(severity);
  }
  function ncsOfProcess(ncs, processId) {
    return ncs.filter((n) => n.processId === processId);
  }
  function ncsOfAudit(ncs, auditId) {
    return ncs.filter((n) => n.auditId === auditId);
  }
  function countByStatus(ncs) {
    const out = { aberta: 0, "em-analise": 0, "em-acao": 0, "aguardando-eficacia": 0, encerrada: 0 };
    for (const nc of ncs) out[nc.status] += 1;
    return out;
  }
  function countBySeverity(ncs) {
    const out = { baixa: 0, media: 0, alta: 0, critica: 0 };
    for (const nc of ncs) out[nc.severity] += 1;
    return out;
  }
  function ncsByProcess(ncs, processes) {
    return processes.map((p) => ({
      processId: p.id,
      open: ncs.filter((n) => n.processId === p.id && isNcOpen(n)).length,
      total: ncs.filter((n) => n.processId === p.id).length
    })).sort((a, b) => b.open - a.open || b.total - a.total);
  }
  function ncAuthor(nc, people) {
    var _a;
    if (nc.anonymous) return null;
    return (_a = personById(people, nc.openedById)) != null ? _a : null;
  }
  function ncAgeDays(nc, now = /* @__PURE__ */ new Date()) {
    const end = nc.effectiveness ? new Date(nc.effectiveness.checkedAt) : now;
    return Math.max(0, Math.round((end.getTime() - new Date(nc.openedAt).getTime()) / DAY));
  }
  var REVIEW_WARN_DAYS = 60;
  function nextReviewAt(doc) {
    return addMonths(doc.lastReviewAt, doc.reviewEveryMonths);
  }
  function docReviewState(doc, now = /* @__PURE__ */ new Date()) {
    if (doc.status !== "vigente") return "na";
    const left = daysUntil(nextReviewAt(doc), now);
    if (left < 0) return "vencido";
    if (left <= REVIEW_WARN_DAYS) return "a-vencer";
    return "em-dia";
  }
  function docReviewDays(doc, now = /* @__PURE__ */ new Date()) {
    return daysUntil(nextReviewAt(doc), now);
  }
  function docsToReview(docs, now = /* @__PURE__ */ new Date()) {
    return docs.filter((d) => {
      const state = docReviewState(d, now);
      return state === "vencido" || state === "a-vencer";
    }).sort((a, b) => docReviewDays(a, now) - docReviewDays(b, now));
  }
  function bumpVersion(version) {
    var _a;
    const major = Number.parseInt((_a = version.split(".")[0]) != null ? _a : "0", 10);
    return (Number.isNaN(major) ? 1 : major + 1) + ".0";
  }
  function docsByStatus(docs, status) {
    return docs.filter((d) => d.status === status);
  }
  function tolerance(goal) {
    return goal === 0 ? 1 : Math.abs(goal) * 0.1;
  }
  function indicatorStateOf(direction, goal, value) {
    const tol = tolerance(goal);
    if (direction === "maior-melhor") {
      if (value >= goal) return "na-meta";
      return value >= goal - tol ? "atencao" : "fora";
    }
    if (value <= goal) return "na-meta";
    return value <= goal + tol ? "atencao" : "fora";
  }
  function lastValue(indicator) {
    const point = indicator.series[indicator.series.length - 1];
    return point ? point.value : null;
  }
  function indicatorState(indicator) {
    const value = lastValue(indicator);
    if (value === null) return null;
    return indicatorStateOf(indicator.direction, indicator.goal, value);
  }
  function indicatorTrend(indicator) {
    const points = indicator.series.slice(-3);
    if (points.length < 2) {
      return { delta: 0, pct: null, direction: "estavel", improving: null, months: points.length };
    }
    const first = points[0].value;
    const last = points[points.length - 1].value;
    const delta = last - first;
    const flat = Math.abs(delta) < 1e-9;
    const pct = first === 0 ? null : delta / Math.abs(first) * 100;
    const direction = flat ? "estavel" : delta > 0 ? "sobe" : "desce";
    const improving = flat ? null : indicator.direction === "maior-melhor" ? delta > 0 : delta < 0;
    return { delta, pct, direction, improving, months: points.length };
  }
  function onTargetCount(indicators) {
    return indicators.filter((i) => indicatorState(i) === "na-meta").length;
  }
  function onTargetRatio(indicators) {
    if (indicators.length === 0) return 0;
    return onTargetCount(indicators) / indicators.length;
  }
  function formatIndicatorValue(value, unit, lang = "pt-BR") {
    var _a;
    const decimals = Number.isInteger(value) ? 0 : 1;
    const text = new Intl.NumberFormat((_a = LOCALE[lang]) != null ? _a : "pt-BR", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(value);
    return unit === "%" ? text + "%" : text + " " + unit;
  }
  function answeredItems(audit) {
    return audit.items.filter((i) => i.result !== "pendente");
  }
  function auditComplete(audit) {
    return audit.items.length > 0 && audit.items.every((i) => i.result !== "pendente");
  }
  function auditProgress(audit) {
    if (audit.items.length === 0) return 0;
    return answeredItems(audit).length / audit.items.length;
  }
  function auditState(audit, now = /* @__PURE__ */ new Date()) {
    if (audit.doneAt !== null) return "realizada";
    if (answeredItems(audit).length > 0) return "em-andamento";
    return daysUntil(audit.plannedFor, now) < 0 ? "atrasada" : "planejada";
  }
  function auditTally(audit) {
    const out = { conforme: 0, naoConforme: 0, observacao: 0, na: 0, pendente: 0 };
    for (const item of audit.items) {
      if (item.result === "conforme") out.conforme += 1;
      else if (item.result === "nao-conforme") out.naoConforme += 1;
      else if (item.result === "observacao") out.observacao += 1;
      else if (item.result === "na") out.na += 1;
      else out.pendente += 1;
    }
    return out;
  }
  function auditsInMonth(audits, now = /* @__PURE__ */ new Date()) {
    const key = monthKeyOf(now.toISOString());
    return audits.filter((a) => a.doneAt !== null && monthKeyOf(a.doneAt) === key);
  }
  function auditsPlannedAhead(audits, now = /* @__PURE__ */ new Date()) {
    return audits.filter((a) => a.doneAt === null).sort((a, b) => daysUntil(a.plannedFor, now) - daysUntil(b.plannedFor, now));
  }
  var TRAINING_WARN_DAYS = 60;
  function trainingExpiry(training, doneAt) {
    return addMonths(doneAt, training.validMonths);
  }
  function personTraining(person, training, now = /* @__PURE__ */ new Date()) {
    const record = person.trainings.find((t) => t.trainingId === training.id);
    if (!record) {
      return { trainingId: training.id, personId: person.id, state: "pendente", doneAt: null, expiresAt: null, daysLeft: null };
    }
    const expiresAt = trainingExpiry(training, record.doneAt);
    const daysLeft = daysUntil(expiresAt, now);
    const state = daysLeft < 0 ? "vencido" : daysLeft <= TRAINING_WARN_DAYS ? "a-vencer" : "em-dia";
    return { trainingId: training.id, personId: person.id, state, doneAt: record.doneAt, expiresAt, daysLeft };
  }
  function trainingRequired(training, roleId) {
    return training.roleIds.includes(roleId);
  }
  function requiredTrainings(trainings, roleId) {
    return trainings.filter((t) => trainingRequired(t, roleId));
  }
  function peopleOfRole(people, roleId) {
    return people.filter((p) => p.roleId === roleId);
  }
  function matrixCell(people, training, roleId, now = /* @__PURE__ */ new Date()) {
    const cell = {
      roleId,
      trainingId: training.id,
      required: trainingRequired(training, roleId),
      total: 0,
      emDia: 0,
      aVencer: 0,
      vencido: 0,
      pendente: 0
    };
    if (!cell.required) return cell;
    for (const person of peopleOfRole(people, roleId)) {
      cell.total += 1;
      const state = personTraining(person, training, now).state;
      if (state === "em-dia") cell.emDia += 1;
      else if (state === "a-vencer") cell.aVencer += 1;
      else if (state === "vencido") cell.vencido += 1;
      else cell.pendente += 1;
    }
    return cell;
  }
  function cellState(cell) {
    if (!cell.required || cell.total === 0) return null;
    if (cell.vencido > 0) return "vencido";
    if (cell.pendente > 0) return "pendente";
    if (cell.aVencer > 0) return "a-vencer";
    return "em-dia";
  }
  function personTrainingRows(people, trainings, now = /* @__PURE__ */ new Date()) {
    return people.map((person) => {
      const cells = requiredTrainings(trainings, person.roleId).map((t) => personTraining(person, t, now));
      return {
        person,
        cells,
        vencido: cells.filter((c) => c.state === "vencido").length,
        aVencer: cells.filter((c) => c.state === "a-vencer").length,
        pendente: cells.filter((c) => c.state === "pendente").length,
        emDia: cells.filter((c) => c.state === "em-dia").length
      };
    });
  }
  function trainingTally(people, trainings, now = /* @__PURE__ */ new Date()) {
    const out = { emDia: 0, aVencer: 0, vencido: 0, pendente: 0, total: 0 };
    for (const row of personTrainingRows(people, trainings, now)) {
      out.emDia += row.emDia;
      out.aVencer += row.aVencer;
      out.vencido += row.vencido;
      out.pendente += row.pendente;
      out.total += row.cells.length;
    }
    return out;
  }
  function peopleWithExpired(people, trainings, now = /* @__PURE__ */ new Date()) {
    return personTrainingRows(people, trainings, now).filter((r) => r.vencido > 0).map((r) => r.person);
  }
  return __toCommonJS(query_tmp_exports);
})();

window.Query = Query;
