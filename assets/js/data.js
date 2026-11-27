/* ===== Dados do SGQ — porta o React src/data/mock.ts =====
   8 processos, 35 não conformidades (todos os status, com causa e ações),
   10 auditorias (6 realizadas com checklist preenchido), 31 documentos
   controlados, 12 indicadores com 12 meses de série, 9 treinamentos e 26
   pessoas em 7 cargos. Datas relativas a hoje (daysAgo/monthsAgo), resolvidas
   uma única vez na carga do módulo — os vencimentos continuam fazendo sentido
   em qualquer dia. Imagens por seed (quImage), nunca picsum.photos. Gerado a
   partir do TypeScript original com esbuild (--loader=ts); depende de Query
   (query.js) já carregado, para computar o status inicial de cada NC. */
var Data = (() => {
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

  var mock_tmp_exports = {};
  __export(mock_tmp_exports, {
    AUDITS: () => AUDITS,
    CERTIFICATIONS: () => CERTIFICATIONS,
    CONTROLLED_DOCS: () => CONTROLLED_DOCS,
    CURRENT_YEAR: () => CURRENT_YEAR,
    INDICATORS: () => INDICATORS,
    NCS: () => NCS,
    ORGANIZATION: () => ORGANIZATION,
    PEOPLE: () => PEOPLE,
    POLICY_GUIDELINES: () => POLICY_GUIDELINES,
    PROCESSES: () => PROCESSES,
    ROLES: () => ROLES,
    STANDARDS: () => STANDARDS,
    TRAININGS: () => TRAININGS,
    daysAgo: () => daysAgo,
    daysAhead: () => daysAhead,
    monthsAgo: () => monthsAgo,
    monthsAhead: () => monthsAhead,
    quImage: () => quImage
  });
  var IMG = {
    work: [
      "1497366216548-37526070297c",
      "1497366811353-6870744d04b2",
      "1542744173-8e7e53415bb0",
      "1568992687947-868a62a9f521",
      "1521737711867-e3b97375f902",
      "1504384308090-c894fdcc538d",
      "1560264280-88b68371db39",
      "1486312338219-ce68d2c6f44d",
      "1521791136064-7986c2920216",
      "1560472354-b33ff0c44a43",
      "1516321318423-f06f85e504b3",
      "1600880292203-757bb62b4baf"
    ],
    people: [
      "1500648767791-00dcc994a43e",
      "1494790108377-be9c29b29330",
      "1507003211169-0a1dd7228f2d",
      "1438761681033-6461ffad8d80",
      "1633332755192-727a05c4013d",
      "1573496359142-b8d87734a5a2"
    ]
  };
  function imgHash(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = h * 31 + s.charCodeAt(i) >>> 0;
    return h;
  }
  function imgCategory(seed) {
    const s = seed.toLowerCase();
    if (/author|avatar|auditor|member|people|person|pessoa|profile|staff|team|user/.test(s)) return "people";
    return "work";
  }
  function unsplash(id, w, h) {
    return "https://images.unsplash.com/photo-" + id + "?w=" + w + "&h=" + h + "&fit=crop&q=70&auto=format";
  }
  function quImage(seed, w = 960, h = 640) {
    const ids = IMG[imgCategory(seed)];
    return unsplash(ids[imgHash("qu-" + seed) % ids.length], w, h);
  }
  var av = (seed) => unsplash(IMG.people[imgHash("qu-av-" + seed) % IMG.people.length], 160, 160);
  var TODAY = /* @__PURE__ */ new Date();
  TODAY.setHours(9, 0, 0, 0);
  function shiftDays(days) {
    const d = new Date(TODAY);
    d.setDate(d.getDate() + days);
    return d.toISOString();
  }
  function daysAgo(days) {
    return shiftDays(-days);
  }
  function daysAhead(days) {
    return shiftDays(days);
  }
  function shiftMonths(months) {
    const d = new Date(TODAY);
    d.setMonth(d.getMonth() + months);
    return d.toISOString();
  }
  function monthsAgo(months) {
    return shiftMonths(-months);
  }
  function monthsAhead(months) {
    return shiftMonths(months);
  }
  function monthKey(back) {
    const d = new Date(TODAY.getFullYear(), TODAY.getMonth() - back, 1);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  }
  function series(values) {
    return values.map((value, i) => ({ month: monthKey(values.length - 1 - i), value }));
  }
  var CURRENT_YEAR = TODAY.getFullYear();
  var ROLES = [
    { id: 1, name: "Diretoria" },
    { id: 2, name: "Coordena\xE7\xE3o da Qualidade" },
    { id: 3, name: "Analista da Qualidade" },
    { id: 4, name: "Engenharia de Processo" },
    { id: 5, name: "Supervis\xE3o de Produ\xE7\xE3o" },
    { id: 6, name: "Opera\xE7\xE3o de CNC" },
    { id: 7, name: "Suprimentos e Log\xEDstica" }
  ];
  var PERSON_SEEDS = [
    { id: 1, name: "Helena Prado", roleId: 2, email: "helena.prado", done: [[1, 8], [2, 6], [4, 5], [8, 10], [9, 14]] },
    { id: 2, name: "Rog\xE9rio Mattos", roleId: 1, email: "rogerio.mattos", done: [[1, 20], [8, 9]] },
    { id: 3, name: "Cl\xE1udia Bastos", roleId: 1, email: "claudia.bastos", done: [[1, 30], [8, 26]] },
    { id: 4, name: "Marcelo Vieira", roleId: 2, email: "marcelo.vieira", done: [[1, 14], [2, 22], [4, 11], [8, 4], [9, 7]] },
    { id: 5, name: "Tatiane Rocha", roleId: 3, email: "tatiane.rocha", done: [[1, 6], [2, 4], [3, 9], [4, 3], [8, 2], [9, 5]] },
    { id: 6, name: "Douglas Nery", roleId: 3, email: "douglas.nery", done: [[1, 18], [2, 26], [3, 20], [4, 16], [8, 12], [9, 19]] },
    { id: 7, name: "Priscila Amorim", roleId: 3, email: "priscila.amorim", done: [[1, 3], [3, 5], [4, 2], [8, 1], [9, 4]] },
    { id: 8, name: "Fernando Salles", roleId: 4, email: "fernando.salles", done: [[1, 10], [3, 8], [4, 7], [5, 15], [6, 5], [8, 6], [9, 9]] },
    { id: 9, name: "Bianca Teixeira", roleId: 4, email: "bianca.teixeira", done: [[1, 5], [3, 26], [4, 4], [5, 12], [6, 14], [8, 3], [9, 6]] },
    { id: 10, name: "Ricardo Peixoto", roleId: 4, email: "ricardo.peixoto", done: [[1, 22], [3, 13], [4, 21], [5, 30], [6, 8], [8, 15], [9, 25]] },
    { id: 11, name: "Sandra Lopes", roleId: 5, email: "sandra.lopes", done: [[1, 7], [3, 6], [4, 5], [5, 18], [6, 4], [8, 8], [9, 10]] },
    { id: 12, name: "Juliano Assis", roleId: 5, email: "juliano.assis", done: [[1, 16], [3, 11], [4, 14], [5, 20], [6, 13], [8, 19], [9, 12]] },
    { id: 13, name: "Vanessa Cordeiro", roleId: 5, email: "vanessa.cordeiro", done: [[1, 4], [3, 3], [4, 2], [5, 9], [6, 2], [8, 5], [9, 3]] },
    { id: 14, name: "Alexandre Pimenta", roleId: 5, email: "alexandre.pimenta", done: [[1, 28], [3, 25], [4, 27], [5, 35], [6, 15], [8, 24], [9, 26]] },
    { id: 15, name: "Wesley Duarte", roleId: 6, email: "wesley.duarte", done: [[3, 7], [5, 10], [6, 6], [8, 9], [9, 11]] },
    { id: 16, name: "Camila Andrade", roleId: 6, email: "camila.andrade", done: [[3, 2], [5, 4], [6, 1], [8, 3], [9, 5]] },
    { id: 17, name: "Everton Bispo", roleId: 6, email: "everton.bispo", done: [[3, 19], [5, 22], [6, 14], [8, 20], [9, 23]] },
    { id: 18, name: "Simone Faria", roleId: 6, email: "simone.faria", done: [[3, 5], [5, 8], [6, 3], [8, 6], [9, 7]] },
    { id: 19, name: "Ot\xE1vio Brand\xE3o", roleId: 6, email: "otavio.brandao", done: [[3, 26], [5, 40], [6, 13], [8, 27], [9, 28]] },
    { id: 20, name: "Larissa Moura", roleId: 6, email: "larissa.moura", done: [[3, 9], [5, 14], [6, 7], [8, 11], [9, 13]] },
    { id: 21, name: "Jonas Ferrari", roleId: 6, email: "jonas.ferrari", done: [[3, 1], [5, 2], [6, 1], [8, 2]] },
    { id: 22, name: "Elaine Cardoso", roleId: 6, email: "elaine.cardoso", done: [[3, 12], [5, 17], [6, 11], [8, 14], [9, 16]] },
    { id: 23, name: "Paulo Sobral", roleId: 7, email: "paulo.sobral", done: [[7, 6], [8, 8]] },
    { id: 24, name: "Regina Vilar", roleId: 7, email: "regina.vilar", done: [[7, 14], [8, 18]] },
    { id: 25, name: "\xCDtalo Menezes", roleId: 7, email: "italo.menezes", done: [[7, 3], [8, 4]] },
    { id: 26, name: "D\xE9bora Quintela", roleId: 7, email: "debora.quintela", done: [[8, 21]] }
  ];
  var PEOPLE = PERSON_SEEDS.map((p) => ({
    id: p.id,
    name: p.name,
    avatar: av("pessoa-" + p.id),
    roleId: p.roleId,
    email: p.email + "@conforme.com",
    trainings: p.done.map(([trainingId, back]) => ({ trainingId, doneAt: monthsAgo(back) }))
  }));
  var TRAININGS = [
    { id: 1, name: "ISO 9001:2015 \u2014 interpreta\xE7\xE3o da norma", validMonths: 36, roleIds: [1, 2, 3, 4, 5] },
    { id: 2, name: "Forma\xE7\xE3o de auditor interno da qualidade", validMonths: 24, roleIds: [2, 3] },
    { id: 3, name: "Metrologia e uso de instrumentos de medi\xE7\xE3o", validMonths: 24, roleIds: [3, 4, 5, 6] },
    { id: 4, name: "An\xE1lise de causa raiz \u2014 5 porqu\xEAs e Ishikawa", validMonths: 24, roleIds: [2, 3, 4, 5] },
    { id: 5, name: "Leitura e interpreta\xE7\xE3o de desenho t\xE9cnico", validMonths: 36, roleIds: [4, 5, 6] },
    { id: 6, name: "Seguran\xE7a em m\xE1quinas e equipamentos \u2014 NR-12", validMonths: 12, roleIds: [4, 5, 6] },
    { id: 7, name: "Movimenta\xE7\xE3o de cargas e empilhadeira \u2014 NR-11", validMonths: 12, roleIds: [7] },
    { id: 8, name: "Boas pr\xE1ticas de 5S no ch\xE3o de f\xE1brica", validMonths: 24, roleIds: [1, 2, 3, 4, 5, 6, 7] },
    { id: 9, name: "Controle estat\xEDstico de processo (CEP)", validMonths: 24, roleIds: [2, 3, 4, 5, 6] }
  ];
  var PROCESSES = [
    {
      id: 1,
      slug: "comercial",
      name: "Comercial e atendimento",
      ownerId: 2,
      color: "#465fff",
      icon: "briefcase",
      description: "An\xE1lise cr\xEDtica do pedido, prazo confirmado com a produ\xE7\xE3o e retorno formal ao cliente. \xC9 por aqui que entra a reclama\xE7\xE3o e \xE9 daqui que sai a resposta."
    },
    {
      id: 2,
      slug: "engenharia",
      name: "Engenharia de produto",
      ownerId: 8,
      color: "#0ba5ec",
      icon: "sliders",
      description: "Desenho, ficha t\xE9cnica, plano de controle e valida\xE7\xE3o do primeiro lote. Toda altera\xE7\xE3o de projeto passa por aprova\xE7\xE3o registrada antes de virar produ\xE7\xE3o."
    },
    {
      id: 3,
      slug: "suprimentos",
      name: "Suprimentos",
      ownerId: 23,
      color: "#7592ff",
      icon: "truck",
      description: "Qualifica\xE7\xE3o e reavalia\xE7\xE3o de fornecedores, inspe\xE7\xE3o de recebimento e tratamento de material n\xE3o conforme na entrada."
    },
    {
      id: 4,
      slug: "producao",
      name: "Produ\xE7\xE3o e usinagem",
      ownerId: 11,
      color: "#f79009",
      icon: "factory",
      description: "Setup, primeira pe\xE7a aprovada, controle de processo por amostragem e identifica\xE7\xE3o do lote em toda a c\xE9lula de usinagem."
    },
    {
      id: 5,
      slug: "qualidade",
      name: "Garantia da qualidade",
      ownerId: 1,
      color: "#12b76a",
      icon: "shield-check",
      description: "Inspe\xE7\xE3o final, calibra\xE7\xE3o dos instrumentos, tratamento de n\xE3o conformidade, auditoria interna e an\xE1lise cr\xEDtica pela dire\xE7\xE3o."
    },
    {
      id: 6,
      slug: "manutencao",
      name: "Manuten\xE7\xE3o",
      ownerId: 10,
      color: "#98a2b3",
      icon: "wrench",
      description: "Plano preventivo por m\xE1quina, ordem de servi\xE7o para corretiva e registro de interven\xE7\xE3o que possa afetar a capacidade do processo."
    },
    {
      id: 7,
      slug: "logistica",
      name: "Log\xEDstica e expedi\xE7\xE3o",
      ownerId: 24,
      color: "#f04438",
      icon: "package",
      description: "Embalagem conforme especifica\xE7\xE3o, confer\xEAncia do romaneio, coleta pela transportadora e comprova\xE7\xE3o de entrega no prazo combinado."
    },
    {
      id: 8,
      slug: "pessoas",
      name: "Pessoas e compet\xEAncia",
      ownerId: 4,
      color: "#dc6803",
      icon: "users",
      description: "Matriz de compet\xEAncia por cargo, plano anual de treinamento, avalia\xE7\xE3o de efic\xE1cia e registro de qualifica\xE7\xE3o dos operadores."
    }
  ];
  var ORGANIZATION = {
    name: "Conforme Ind\xFAstria Metal\xFArgica Ltda.",
    cnpj: "18.427.905/0001-64",
    site: "conforme.com.br",
    unit: "Planta Jundia\xED \u2014 SP",
    scope: "Projeto, usinagem e assist\xEAncia t\xE9cnica de componentes met\xE1licos de precis\xE3o para os setores automotivo e agr\xEDcola.",
    policyVersion: "4.0",
    policyApprovedAt: monthsAgo(7),
    qualityLeadId: 1
  };
  var STANDARDS = [
    {
      id: 1,
      code: "ISO 9001:2015",
      name: "Sistemas de gest\xE3o da qualidade \u2014 requisitos",
      clauses: [
        { code: "4.4", title: "Sistema de gest\xE3o da qualidade e seus processos" },
        { code: "5.1", title: "Lideran\xE7a e comprometimento" },
        { code: "5.2", title: "Pol\xEDtica da qualidade" },
        { code: "6.1", title: "A\xE7\xF5es para abordar riscos e oportunidades" },
        { code: "6.2", title: "Objetivos da qualidade e planejamento" },
        { code: "7.1.5", title: "Recursos de monitoramento e medi\xE7\xE3o" },
        { code: "7.2", title: "Compet\xEAncia" },
        { code: "7.5", title: "Informa\xE7\xE3o documentada" },
        { code: "8.1", title: "Planejamento e controle operacionais" },
        { code: "8.2", title: "Requisitos para produtos e servi\xE7os" },
        { code: "8.4", title: "Controle de provedores externos" },
        { code: "8.5.1", title: "Controle de produ\xE7\xE3o e provis\xE3o de servi\xE7o" },
        { code: "8.5.2", title: "Identifica\xE7\xE3o e rastreabilidade" },
        { code: "8.6", title: "Libera\xE7\xE3o de produtos e servi\xE7os" },
        { code: "8.7", title: "Controle de sa\xEDdas n\xE3o conformes" },
        { code: "9.1", title: "Monitoramento, medi\xE7\xE3o, an\xE1lise e avalia\xE7\xE3o" },
        { code: "9.2", title: "Auditoria interna" },
        { code: "9.3", title: "An\xE1lise cr\xEDtica pela dire\xE7\xE3o" },
        { code: "10.2", title: "N\xE3o conformidade e a\xE7\xE3o corretiva" },
        { code: "10.3", title: "Melhoria cont\xEDnua" }
      ]
    },
    {
      id: 2,
      code: "IATF 16949:2016",
      name: "Requisitos de sistema de gest\xE3o da qualidade para a cadeia automotiva",
      clauses: [
        { code: "7.1.5.1.1", title: "An\xE1lise de sistema de medi\xE7\xE3o (MSA)" },
        { code: "8.3.5", title: "Sa\xEDdas de projeto e desenvolvimento" },
        { code: "8.5.1.1", title: "Plano de controle" },
        { code: "8.5.6.1", title: "Controle de mudan\xE7as de processo" },
        { code: "9.1.1.1", title: "Monitoramento de processos de manufatura" },
        { code: "10.2.3", title: "Solu\xE7\xE3o de problemas" }
      ]
    },
    {
      id: 3,
      code: "ISO 14001:2015",
      name: "Sistemas de gest\xE3o ambiental \u2014 requisitos",
      clauses: [
        { code: "6.1.2", title: "Aspectos ambientais" },
        { code: "8.2", title: "Prepara\xE7\xE3o e resposta a emerg\xEAncias" },
        { code: "9.1.2", title: "Avalia\xE7\xE3o do atendimento a requisitos legais" }
      ]
    }
  ];
  var CERTIFICATIONS = [
    {
      id: 1,
      standard: "ISO 9001:2015",
      title: "Sistema de gest\xE3o da qualidade",
      scope: "Projeto, usinagem e assist\xEAncia t\xE9cnica de componentes met\xE1licos de precis\xE3o para os setores automotivo e agr\xEDcola \u2014 Planta Jundia\xED (SP).",
      body: "Bureau Latina Certifica\xE7\xF5es",
      certificate: "BLC-9001-2419",
      issuedAt: monthsAgo(20),
      validUntil: monthsAhead(16),
      history: [
        { at: monthsAgo(20), kind: "recertificacao", body: "Bureau Latina Certifica\xE7\xF5es", findings: 2, result: "recomendado" },
        { at: monthsAgo(8), kind: "manutencao", body: "Bureau Latina Certifica\xE7\xF5es", findings: 1, result: "recomendado" },
        { at: monthsAgo(32), kind: "manutencao", body: "Bureau Latina Certifica\xE7\xF5es", findings: 3, result: "recomendado-com-ressalva" },
        { at: monthsAgo(44), kind: "certificacao", body: "Bureau Latina Certifica\xE7\xF5es", findings: 4, result: "recomendado-com-ressalva" }
      ]
    },
    {
      id: 2,
      standard: "IATF 16949:2016",
      title: "Qualidade para a cadeia automotiva",
      scope: "Usinagem de precis\xE3o de pe\xE7as seriadas para montadoras e sistemistas \u2014 Planta Jundia\xED (SP).",
      body: "Bureau Latina Certifica\xE7\xF5es",
      certificate: "BLC-16949-0871",
      issuedAt: monthsAgo(11),
      validUntil: monthsAhead(25),
      history: [
        { at: monthsAgo(11), kind: "certificacao", body: "Bureau Latina Certifica\xE7\xF5es", findings: 5, result: "recomendado-com-ressalva" }
      ]
    },
    {
      id: 3,
      standard: "ISO 14001:2015",
      title: "Gest\xE3o ambiental",
      scope: "Controle de res\xEDduos de usinagem, fluidos de corte e emiss\xF5es da planta de Jundia\xED (SP).",
      body: "Instituto Paulista de Conformidade",
      certificate: "IPC-14001-0335",
      issuedAt: monthsAgo(29),
      validUntil: monthsAhead(7),
      history: [
        { at: monthsAgo(29), kind: "certificacao", body: "Instituto Paulista de Conformidade", findings: 3, result: "recomendado" },
        { at: monthsAgo(5), kind: "manutencao", body: "Instituto Paulista de Conformidade", findings: 2, result: "recomendado" }
      ]
    }
  ];
  var POLICY_GUIDELINES = [
    {
      title: "Entender o requisito antes de produzir",
      text: "Nenhum pedido entra em produ\xE7\xE3o sem an\xE1lise cr\xEDtica registrada do desenho, do prazo e da capacidade da c\xE9lula que vai fabricar."
    },
    {
      title: "Medir o processo, n\xE3o s\xF3 a pe\xE7a",
      text: "Cada fam\xEDlia de pe\xE7a tem plano de controle, instrumento calibrado e frequ\xEAncia de amostragem definida. O que n\xE3o \xE9 medido n\xE3o \xE9 liberado."
    },
    {
      title: "Tratar a causa, n\xE3o o sintoma",
      text: "Toda n\xE3o conformidade passa por an\xE1lise de causa e plano de a\xE7\xE3o com respons\xE1vel e prazo. O fechamento s\xF3 acontece depois da verifica\xE7\xE3o de efic\xE1cia."
    },
    {
      title: "Qualificar quem opera",
      text: "A matriz de compet\xEAncia define o treinamento exigido por cargo, com validade e reciclagem. Operador sem qualifica\xE7\xE3o vigente n\xE3o assume a c\xE9lula sozinho."
    },
    {
      title: "Escolher e acompanhar fornecedor",
      text: "Fornecedor entra por qualifica\xE7\xE3o documentada e permanece por desempenho medido em \xEDndice de aprova\xE7\xE3o de lote e pontualidade."
    },
    {
      title: "Melhorar com o que os n\xFAmeros mostram",
      text: "Os indicadores dos oito processos s\xE3o analisados mensalmente e revisados pela dire\xE7\xE3o a cada semestre, com decis\xE3o registrada."
    }
  ];
  var INDICATORS = [
    {
      id: 1,
      name: "\xCDndice de refugo na usinagem",
      processId: 4,
      unit: "%",
      goal: 1.5,
      direction: "menor-melhor",
      series: series([2.4, 2.2, 2.5, 2.1, 1.9, 2, 1.8, 1.7, 1.6, 1.5, 1.4, 1.3])
    },
    {
      id: 2,
      name: "Retrabalho sobre pe\xE7as produzidas",
      processId: 4,
      unit: "%",
      goal: 2,
      direction: "menor-melhor",
      series: series([1.8, 2, 2.3, 2.6, 2.4, 2.7, 2.9, 3.1, 2.8, 3, 3.3, 3.5])
    },
    {
      id: 3,
      name: "Efici\xEAncia global dos equipamentos (OEE)",
      processId: 4,
      unit: "%",
      goal: 82,
      direction: "maior-melhor",
      series: series([76, 77, 78, 79, 78, 80, 81, 80, 82, 83, 84, 85])
    },
    {
      id: 4,
      name: "Entregas no prazo acordado",
      processId: 7,
      unit: "%",
      goal: 96,
      direction: "maior-melhor",
      series: series([97, 96, 95, 96, 94, 95, 93, 94, 92, 93, 91, 90])
    },
    {
      id: 5,
      name: "Reclama\xE7\xF5es de cliente no m\xEAs",
      processId: 1,
      unit: "un",
      goal: 3,
      direction: "menor-melhor",
      series: series([6, 5, 7, 4, 5, 4, 3, 4, 3, 2, 3, 2])
    },
    {
      id: 6,
      name: "Satisfa\xE7\xE3o do cliente (pesquisa trimestral)",
      processId: 1,
      unit: "pts",
      goal: 8.5,
      direction: "maior-melhor",
      series: series([8.1, 8.1, 8.2, 8.3, 8.3, 8.4, 8.4, 8.5, 8.6, 8.6, 8.7, 8.8])
    },
    {
      id: 7,
      name: "N\xE3o conformidades encerradas no prazo",
      processId: 5,
      unit: "%",
      goal: 90,
      direction: "maior-melhor",
      series: series([82, 84, 81, 85, 87, 86, 88, 89, 87, 90, 91, 89])
    },
    {
      id: 8,
      name: "Tempo m\xE9dio de tratamento de NC",
      processId: 5,
      unit: "dias",
      goal: 30,
      direction: "menor-melhor",
      series: series([44, 42, 41, 39, 38, 36, 35, 33, 32, 31, 30, 29])
    },
    {
      id: 9,
      name: "\xCDndice de aprova\xE7\xE3o de lotes recebidos",
      processId: 3,
      unit: "%",
      goal: 95,
      direction: "maior-melhor",
      series: series([93, 94, 92, 95, 94, 96, 95, 96, 97, 96, 97, 97])
    },
    {
      id: 10,
      name: "Atendimento ao plano de manuten\xE7\xE3o preventiva",
      processId: 6,
      unit: "%",
      goal: 90,
      direction: "maior-melhor",
      series: series([88, 86, 85, 84, 82, 83, 81, 80, 79, 78, 77, 76])
    },
    {
      id: 11,
      name: "Horas de treinamento por colaborador",
      processId: 8,
      unit: "h",
      goal: 2,
      direction: "maior-melhor",
      series: series([1.4, 1.6, 1.5, 1.8, 2, 1.9, 2.1, 2.2, 2, 2.3, 2.4, 2.5])
    },
    {
      id: 12,
      name: "Ader\xEAncia ao cronograma de auditoria interna",
      processId: 5,
      unit: "%",
      goal: 100,
      direction: "maior-melhor",
      series: series([100, 100, 75, 100, 100, 100, 80, 100, 100, 100, 100, 80])
    }
  ];
  var DOC_SEEDS = [
    {
      id: 1,
      code: "MQ-01",
      title: "Manual do sistema de gest\xE3o da qualidade",
      processId: 5,
      version: "6.0",
      status: "vigente",
      approved: 7,
      approverId: 2,
      reviewEveryMonths: 24,
      reviewed: 7,
      summary: "Escopo do SGQ, mapa dos oito processos, intera\xE7\xF5es e exclus\xF5es justificadas.",
      history: [["5.0", 31, "Substitu\xEDda pela vers\xE3o 6.0 \u2014 inclus\xE3o do processo de assist\xEAncia t\xE9cnica."], ["4.0", 55, "Substitu\xEDda pela vers\xE3o 5.0 \u2014 revis\xE3o do escopo ap\xF3s a planta de Jundia\xED."]]
    },
    {
      id: 2,
      code: "POL-01",
      title: "Pol\xEDtica da qualidade",
      processId: 5,
      version: "4.0",
      status: "vigente",
      approved: 7,
      approverId: 2,
      reviewEveryMonths: 24,
      reviewed: 7,
      summary: "Compromisso da dire\xE7\xE3o, diretrizes e liga\xE7\xE3o com os objetivos da qualidade.",
      history: [["3.0", 33, "Substitu\xEDda pela vers\xE3o 4.0 \u2014 nova diretriz sobre qualifica\xE7\xE3o de operador."]]
    },
    {
      id: 3,
      code: "PQ-01",
      title: "Procedimento de controle de informa\xE7\xE3o documentada",
      processId: 5,
      version: "5.0",
      status: "vigente",
      approved: 14,
      approverId: 1,
      reviewEveryMonths: 24,
      reviewed: 14,
      summary: "Como um documento nasce, \xE9 aprovado, distribu\xEDdo, revisado e recolhido quando obsoleto.",
      history: [["4.0", 40, "Substitu\xEDda pela vers\xE3o 5.0 \u2014 codifica\xE7\xE3o por processo."]]
    },
    {
      id: 4,
      code: "PQ-02",
      title: "Procedimento de auditoria interna",
      processId: 5,
      version: "3.0",
      status: "vigente",
      approved: 10,
      approverId: 1,
      reviewEveryMonths: 24,
      reviewed: 10,
      summary: "Programa anual, crit\xE9rio de sele\xE7\xE3o do auditor, condu\xE7\xE3o do checklist e relat\xF3rio de achados.",
      history: [["2.0", 36, "Substitu\xEDda pela vers\xE3o 3.0 \u2014 independ\xEAncia do auditor em rela\xE7\xE3o ao processo auditado."]]
    },
    {
      id: 5,
      code: "PQ-03",
      title: "Procedimento de tratamento de n\xE3o conformidade e a\xE7\xE3o corretiva",
      processId: 5,
      version: "4.0",
      status: "vigente",
      approved: 3,
      approverId: 1,
      reviewEveryMonths: 24,
      reviewed: 3,
      summary: "Registro, an\xE1lise de causa pelos 5 porqu\xEAs, plano de a\xE7\xE3o e verifica\xE7\xE3o de efic\xE1cia.",
      history: [["3.0", 28, "Substitu\xEDda pela vers\xE3o 4.0 \u2014 verifica\xE7\xE3o de efic\xE1cia obrigat\xF3ria antes do encerramento."]]
    },
    {
      id: 6,
      code: "PQ-04",
      title: "Procedimento de an\xE1lise cr\xEDtica pela dire\xE7\xE3o",
      processId: 5,
      version: "2.0",
      status: "vigente",
      approved: 26,
      approverId: 2,
      reviewEveryMonths: 24,
      reviewed: 26,
      summary: "Pauta m\xEDnima, periodicidade semestral, entradas obrigat\xF3rias e registro das decis\xF5es.",
      history: []
    },
    {
      id: 7,
      code: "PQ-05",
      title: "Procedimento de controle de sa\xEDda n\xE3o conforme",
      processId: 5,
      version: "3.0",
      status: "vigente",
      approved: 9,
      approverId: 1,
      reviewEveryMonths: 24,
      reviewed: 9,
      summary: "Identifica\xE7\xE3o, segrega\xE7\xE3o, decis\xE3o de destino (retrabalho, concess\xE3o ou refugo) e registro.",
      history: [["2.0", 35, "Substitu\xEDda pela vers\xE3o 3.0 \u2014 inclus\xE3o do fluxo de concess\xE3o com o cliente."]]
    },
    {
      id: 8,
      code: "PQ-06",
      title: "Procedimento de calibra\xE7\xE3o e controle de instrumentos",
      processId: 5,
      version: "4.0",
      status: "vigente",
      approved: 19,
      approverId: 1,
      reviewEveryMonths: 12,
      reviewed: 19,
      summary: "Invent\xE1rio, periodicidade, laborat\xF3rio acreditado e tratamento do instrumento fora de toler\xE2ncia.",
      history: [["3.0", 43, "Substitu\xEDda pela vers\xE3o 4.0 \u2014 inclus\xE3o do estudo de R&R."]]
    },
    {
      id: 9,
      code: "PQ-07",
      title: "Procedimento de qualifica\xE7\xE3o e reavalia\xE7\xE3o de fornecedores",
      processId: 3,
      version: "3.0",
      status: "vigente",
      approved: 16,
      approverId: 1,
      reviewEveryMonths: 12,
      reviewed: 16,
      summary: "Crit\xE9rio de entrada, auditoria de segunda parte, \xEDndice de desempenho e descredenciamento.",
      history: [["2.0", 41, "Substitu\xEDda pela vers\xE3o 3.0 \u2014 \xEDndice de aprova\xE7\xE3o de lote como crit\xE9rio de perman\xEAncia."]]
    },
    {
      id: 10,
      code: "PQ-08",
      title: "Procedimento de an\xE1lise cr\xEDtica de pedido",
      processId: 1,
      version: "2.0",
      status: "vigente",
      approved: 5,
      approverId: 2,
      reviewEveryMonths: 24,
      reviewed: 5,
      summary: "Confer\xEAncia de desenho, prazo, capacidade e condi\xE7\xF5es comerciais antes do aceite formal.",
      history: [["1.0", 30, "Substitu\xEDda pela vers\xE3o 2.0 \u2014 confirma\xE7\xE3o de prazo com a programa\xE7\xE3o da produ\xE7\xE3o."]]
    },
    {
      id: 11,
      code: "PQ-09",
      title: "Procedimento de controle de projeto e altera\xE7\xE3o de engenharia",
      processId: 2,
      version: "3.0",
      status: "vigente",
      approved: 13,
      approverId: 1,
      reviewEveryMonths: 24,
      reviewed: 13,
      summary: "Entradas, sa\xEDdas, verifica\xE7\xE3o, valida\xE7\xE3o e comunica\xE7\xE3o de mudan\xE7a ao cliente.",
      history: [["2.0", 38, "Substitu\xEDda pela vers\xE3o 3.0 \u2014 aprova\xE7\xE3o de altera\xE7\xE3o antes da libera\xE7\xE3o de produ\xE7\xE3o."]]
    },
    {
      id: 12,
      code: "PQ-10",
      title: "Procedimento de manuten\xE7\xE3o preventiva e corretiva",
      processId: 6,
      version: "2.0",
      status: "vigente",
      approved: 22,
      approverId: 1,
      reviewEveryMonths: 12,
      reviewed: 22,
      summary: "Plano por m\xE1quina, ordem de servi\xE7o, pe\xE7as cr\xEDticas e registro de interven\xE7\xE3o.",
      history: []
    },
    {
      id: 13,
      code: "PQ-11",
      title: "Procedimento de gest\xE3o de compet\xEAncia e treinamento",
      processId: 8,
      version: "3.0",
      status: "vigente",
      approved: 6,
      approverId: 1,
      reviewEveryMonths: 24,
      reviewed: 6,
      summary: "Matriz cargo \xD7 treinamento, plano anual, validade e avalia\xE7\xE3o de efic\xE1cia do treinamento.",
      history: [["2.0", 32, "Substitu\xEDda pela vers\xE3o 3.0 \u2014 validade por treinamento e reciclagem obrigat\xF3ria."]]
    },
    {
      id: 14,
      code: "IT-01",
      title: "Instru\xE7\xE3o de setup e aprova\xE7\xE3o da primeira pe\xE7a",
      processId: 4,
      version: "5.0",
      status: "vigente",
      approved: 4,
      approverId: 8,
      reviewEveryMonths: 12,
      reviewed: 4,
      summary: "Sequ\xEAncia de setup na c\xE9lula de usinagem e crit\xE9rio de libera\xE7\xE3o da primeira pe\xE7a pela inspe\xE7\xE3o.",
      history: [["4.0", 17, "Substitu\xEDda pela vers\xE3o 5.0 \u2014 dupla confer\xEAncia de cota cr\xEDtica."]]
    },
    {
      id: 15,
      code: "IT-02",
      title: "Instru\xE7\xE3o de inspe\xE7\xE3o de recebimento",
      processId: 3,
      version: "3.0",
      status: "vigente",
      approved: 15,
      approverId: 1,
      reviewEveryMonths: 12,
      reviewed: 15,
      summary: "Plano de amostragem por criticidade, confer\xEAncia de certificado de material e registro no lote.",
      history: []
    },
    {
      id: 16,
      code: "IT-03",
      title: "Instru\xE7\xE3o de inspe\xE7\xE3o final e libera\xE7\xE3o",
      processId: 5,
      version: "4.0",
      status: "vigente",
      approved: 8,
      approverId: 1,
      reviewEveryMonths: 12,
      reviewed: 8,
      summary: "Cotas obrigat\xF3rias, frequ\xEAncia, instrumento indicado e assinatura de libera\xE7\xE3o por lote.",
      history: [["3.0", 21, "Substitu\xEDda pela vers\xE3o 4.0 \u2014 inclus\xE3o do ensaio de dureza por amostragem."]]
    },
    {
      id: 17,
      code: "IT-04",
      title: "Instru\xE7\xE3o de identifica\xE7\xE3o e rastreabilidade de lote",
      processId: 4,
      version: "2.0",
      status: "vigente",
      approved: 11,
      approverId: 8,
      reviewEveryMonths: 12,
      reviewed: 11,
      summary: "Etiqueta de lote, registro da ordem de produ\xE7\xE3o e amarra\xE7\xE3o com a mat\xE9ria-prima.",
      history: []
    },
    {
      id: 18,
      code: "IT-05",
      title: "Instru\xE7\xE3o de embalagem e confer\xEAncia de expedi\xE7\xE3o",
      processId: 7,
      version: "3.0",
      status: "vigente",
      approved: 18,
      approverId: 2,
      reviewEveryMonths: 12,
      reviewed: 18,
      summary: "Padr\xE3o de embalagem por fam\xEDlia, confer\xEAncia dupla do romaneio e registro fotogr\xE1fico da carga.",
      history: [["2.0", 39, "Substitu\xEDda pela vers\xE3o 3.0 \u2014 embalagem retorn\xE1vel para o cliente automotivo."]]
    },
    {
      id: 19,
      code: "IT-06",
      title: "Instru\xE7\xE3o de opera\xE7\xE3o do centro de usinagem CNC-04",
      processId: 4,
      version: "2.0",
      status: "vigente",
      approved: 2,
      approverId: 8,
      reviewEveryMonths: 24,
      reviewed: 2,
      summary: "Partida, refer\xEAncia de zero-pe\xE7a, par\xE2metros de corte e parada segura do equipamento.",
      history: []
    },
    {
      id: 20,
      code: "IT-07",
      title: "Instru\xE7\xE3o de descarte de fluido de corte e cavaco",
      processId: 6,
      version: "2.0",
      status: "vigente",
      approved: 12,
      approverId: 1,
      reviewEveryMonths: 12,
      reviewed: 12,
      summary: "Segrega\xE7\xE3o por tipo, conten\xE7\xE3o de derramamento e nota do transportador licenciado.",
      history: []
    },
    {
      id: 21,
      code: "FR-01",
      title: "Formul\xE1rio de registro de n\xE3o conformidade",
      processId: 5,
      version: "4.0",
      status: "vigente",
      approved: 3,
      approverId: 1,
      reviewEveryMonths: 24,
      reviewed: 3,
      summary: "Campos m\xEDnimos do registro: o qu\xEA, onde, quando, evid\xEAncia, causa e plano de a\xE7\xE3o.",
      history: []
    },
    {
      id: 22,
      code: "FR-02",
      title: "Formul\xE1rio de checklist de auditoria interna",
      processId: 5,
      version: "3.0",
      status: "vigente",
      approved: 10,
      approverId: 1,
      reviewEveryMonths: 24,
      reviewed: 10,
      summary: "Requisito da norma, pergunta, resultado e evid\xEAncia observada durante a auditoria.",
      history: []
    },
    {
      id: 23,
      code: "FR-03",
      title: "Formul\xE1rio de avalia\xE7\xE3o de efic\xE1cia de treinamento",
      processId: 8,
      version: "2.0",
      status: "vigente",
      approved: 20,
      approverId: 1,
      reviewEveryMonths: 24,
      reviewed: 20,
      summary: "Avalia\xE7\xE3o do supervisor 60 dias depois do treinamento, com evid\xEAncia de aplica\xE7\xE3o pr\xE1tica.",
      history: []
    },
    {
      id: 24,
      code: "PQ-12",
      title: "Procedimento de gest\xE3o de riscos e oportunidades",
      processId: 5,
      version: "1.0",
      status: "em-aprovacao",
      approved: null,
      approverId: 1,
      reviewEveryMonths: 24,
      reviewed: 1,
      summary: "Matriz de risco por processo, crit\xE9rio de prioriza\xE7\xE3o e acompanhamento das a\xE7\xF5es escolhidas.",
      history: []
    },
    {
      id: 25,
      code: "IT-08",
      title: "Instru\xE7\xE3o de medi\xE7\xE3o por scanner tridimensional",
      processId: 5,
      version: "1.0",
      status: "em-aprovacao",
      approved: null,
      approverId: 1,
      reviewEveryMonths: 12,
      reviewed: 0,
      summary: "Prepara\xE7\xE3o da pe\xE7a, refer\xEAncia de fixa\xE7\xE3o e leitura do relat\xF3rio de desvio dimensional.",
      history: []
    },
    {
      id: 26,
      code: "PQ-13",
      title: "Procedimento de atendimento a reclama\xE7\xE3o de cliente",
      processId: 1,
      version: "1.0",
      status: "em-aprovacao",
      approved: null,
      approverId: 2,
      reviewEveryMonths: 24,
      reviewed: 0,
      summary: "Prazo de primeira resposta, abertura autom\xE1tica de NC e retorno formal com evid\xEAncia de tratativa.",
      history: []
    },
    {
      id: 27,
      code: "IT-09",
      title: "Instru\xE7\xE3o de troca r\xE1pida de ferramenta (SMED)",
      processId: 4,
      version: "0.3",
      status: "rascunho",
      approved: null,
      approverId: 8,
      reviewEveryMonths: 12,
      reviewed: 0,
      summary: "Separa\xE7\xE3o de atividades internas e externas de setup na c\xE9lula de usinagem.",
      history: []
    },
    {
      id: 28,
      code: "IT-10",
      title: "Instru\xE7\xE3o de inspe\xE7\xE3o por atributo com gabarito",
      processId: 5,
      version: "0.2",
      status: "rascunho",
      approved: null,
      approverId: 1,
      reviewEveryMonths: 12,
      reviewed: 0,
      summary: "Uso do gabarito passa/n\xE3o-passa nas fam\xEDlias de pe\xE7a sem cota cr\xEDtica.",
      history: []
    },
    {
      id: 29,
      code: "PQ-14",
      title: "Procedimento de controle de dispositivo de medi\xE7\xE3o do cliente",
      processId: 5,
      version: "0.1",
      status: "rascunho",
      approved: null,
      approverId: 1,
      reviewEveryMonths: 24,
      reviewed: 0,
      summary: "Recebimento, guarda e devolu\xE7\xE3o de dispositivo cedido pelo cliente para inspe\xE7\xE3o.",
      history: []
    },
    {
      id: 30,
      code: "IT-11",
      title: "Instru\xE7\xE3o de opera\xE7\xE3o do torno TRN-02 (recolhida)",
      processId: 4,
      version: "3.0",
      status: "obsoleto",
      approved: 27,
      approverId: 8,
      reviewEveryMonths: 12,
      reviewed: 27,
      summary: "Equipamento desativado na reforma da c\xE9lula 2. Mantida apenas para consulta hist\xF3rica.",
      history: [["2.0", 48, "Substitu\xEDda pela vers\xE3o 3.0 \u2014 novo cabe\xE7ote de fixa\xE7\xE3o."]]
    },
    {
      id: 31,
      code: "PQ-15",
      title: "Procedimento de inspe\xE7\xE3o por amostragem militar (recolhido)",
      processId: 5,
      version: "2.0",
      status: "obsoleto",
      approved: 34,
      approverId: 1,
      reviewEveryMonths: 24,
      reviewed: 34,
      summary: "Substitu\xEDdo pelo plano de controle por fam\xEDlia de pe\xE7a descrito na IT-03.",
      history: []
    }
  ];
  var CONTROLLED_DOCS = DOC_SEEDS.map((d) => ({
    id: d.id,
    code: d.code,
    title: d.title,
    processId: d.processId,
    version: d.version,
    status: d.status,
    approvedAt: d.approved === null ? null : monthsAgo(d.approved),
    approverId: d.approverId,
    reviewEveryMonths: d.reviewEveryMonths,
    lastReviewAt: monthsAgo(d.reviewed),
    summary: d.summary,
    history: d.history.map(([version, back, note]) => ({ version, at: monthsAgo(back), note }))
  }));
  var AUDIT_SEEDS = [
    {
      id: 1,
      code: "AI-" + CURRENT_YEAR + "-01",
      standard: "ISO 9001:2015",
      scope: "C\xE9lula de usinagem 1 a 4: setup, primeira pe\xE7a, controle de processo e identifica\xE7\xE3o de lote.",
      processIds: [4],
      auditorId: 5,
      plannedIn: -302,
      doneAgo: 300,
      items: [
        ["8.1", "A ordem de produ\xE7\xE3o traz o roteiro, o plano de controle e a vers\xE3o vigente do desenho?", "conforme", "Amostradas 6 ordens da semana; todas com a IT-01 na revis\xE3o vigente.", null],
        ["8.5.1", "A primeira pe\xE7a de cada setup \xE9 aprovada pela inspe\xE7\xE3o antes de liberar o lote?", "conforme", "Registro de primeira pe\xE7a arquivado por ordem, com assinatura do inspetor.", null],
        ["8.5.1", "A instru\xE7\xE3o de trabalho dispon\xEDvel no posto corresponde \xE0 revis\xE3o vigente?", "nao-conforme", "C\xE9lula 4 operando com a IT-01 revis\xE3o 3.0 enquanto a vigente \xE9 a 4.0.", 30],
        ["8.5.2", "Cada lote em processo est\xE1 identificado e amarrado \xE0 mat\xE9ria-prima de origem?", "conforme", "Etiquetas conferidas em 4 lotes em curso.", null],
        ["7.1.5", "Os instrumentos usados na c\xE9lula est\xE3o dentro da validade de calibra\xE7\xE3o?", "observacao", "Dois micr\xF4metros vencem em menos de 30 dias; recomend\xE1vel antecipar o envio.", null],
        ["8.7", "A pe\xE7a reprovada \xE9 segregada em local identificado at\xE9 a decis\xE3o de destino?", "conforme", "Contentor vermelho identificado, com registro de destino no verso da ordem.", null],
        ["7.2", "O operador da c\xE9lula tem qualifica\xE7\xE3o registrada para o equipamento?", "conforme", "Matriz de compet\xEAncia conferida para os quatro operadores do turno.", null],
        ["9.1", "O \xEDndice de refugo da c\xE9lula \xE9 acompanhado e comparado com a meta?", "conforme", "Quadro de gest\xE3o \xE0 vista atualizado semanalmente.", null]
      ]
    },
    {
      id: 2,
      code: "AI-" + CURRENT_YEAR + "-02",
      standard: "ISO 9001:2015",
      scope: "Suprimentos: qualifica\xE7\xE3o de fornecedor, inspe\xE7\xE3o de recebimento e material n\xE3o conforme na entrada.",
      processIds: [3],
      auditorId: 6,
      plannedIn: -242,
      doneAgo: 240,
      items: [
        ["8.4", "Existe crit\xE9rio documentado para qualificar um novo fornecedor?", "conforme", "PQ-07 aplicada nos tr\xEAs fornecedores inclu\xEDdos no semestre.", null],
        ["8.4", "O desempenho dos fornecedores \xE9 reavaliado na periodicidade definida?", "observacao", "Reavalia\xE7\xE3o feita, por\xE9m concentrada no fim do prazo.", null],
        ["8.4", "Os lotes recebidos passam por inspe\xE7\xE3o conforme o plano de amostragem?", "conforme", "Registros da IT-02 conferidos em 8 notas.", null],
        ["8.7", "O material reprovado no recebimento fica segregado e identificado?", "nao-conforme", "Dois paletes reprovados encontrados junto ao estoque liberado, sem identifica\xE7\xE3o.", 20],
        ["8.5.2", "O certificado de mat\xE9ria-prima \xE9 arquivado e amarrado ao lote?", "conforme", "Arquivo digital por n\xFAmero de corrida.", null],
        ["7.5", "A vers\xE3o vigente da IT-02 est\xE1 dispon\xEDvel no posto de recebimento?", "conforme", "C\xF3pia controlada no posto, revis\xE3o 3.0.", null],
        ["9.1", "O \xEDndice de aprova\xE7\xE3o de lotes \xE9 medido e analisado?", "conforme", "Indicador mensal com meta de 95%.", null]
      ]
    },
    {
      id: 3,
      code: "AI-" + CURRENT_YEAR + "-03",
      standard: "ISO 9001:2015",
      scope: "Comercial: an\xE1lise cr\xEDtica de pedido, comunica\xE7\xE3o com o cliente e tratamento de reclama\xE7\xE3o.",
      processIds: [1],
      auditorId: 5,
      plannedIn: -182,
      doneAgo: 180,
      items: [
        ["8.2", "Todo pedido passa por an\xE1lise cr\xEDtica registrada antes do aceite?", "conforme", "Amostradas 10 propostas do trimestre; todas com o registro da PQ-08.", null],
        ["8.2", "O prazo prometido ao cliente \xE9 confirmado com a programa\xE7\xE3o da produ\xE7\xE3o?", "observacao", "Confirma\xE7\xE3o por mensagem, sem registro no sistema em 2 casos.", null],
        ["8.2", "As altera\xE7\xF5es de pedido s\xE3o comunicadas formalmente ao cliente?", "conforme", "Hist\xF3rico de e-mail anexado \xE0 proposta.", null],
        ["10.2", "A reclama\xE7\xE3o de cliente vira registro de n\xE3o conformidade?", "conforme", "Cinco reclama\xE7\xF5es no per\xEDodo, todas com NC aberta.", null],
        ["9.1", "A satisfa\xE7\xE3o do cliente \xE9 medida na periodicidade definida?", "conforme", "Pesquisa trimestral com 32 respostas na \xFAltima rodada.", null],
        ["7.5", "Os registros comerciais t\xEAm tempo de guarda definido?", "conforme", "Cinco anos, conforme a PQ-01.", null]
      ]
    },
    {
      id: 4,
      code: "AI-" + CURRENT_YEAR + "-04",
      standard: "ISO 9001:2015",
      scope: "Garantia da qualidade: calibra\xE7\xE3o, inspe\xE7\xE3o final, tratamento de NC e an\xE1lise cr\xEDtica pela dire\xE7\xE3o.",
      processIds: [5],
      auditorId: 4,
      plannedIn: -122,
      doneAgo: 120,
      items: [
        ["7.1.5", "Todos os instrumentos do invent\xE1rio est\xE3o com calibra\xE7\xE3o dentro da validade?", "nao-conforme", "Paqu\xEDmetro PQ-118 em uso na inspe\xE7\xE3o final com certificado vencido h\xE1 40 dias.", 8],
        ["7.1.5", "O instrumento reprovado na calibra\xE7\xE3o tem tratamento definido?", "conforme", "PQ-06 prev\xEA bloqueio e avalia\xE7\xE3o retroativa dos lotes medidos.", null],
        ["8.6", "A libera\xE7\xE3o do lote \xE9 registrada com assinatura do respons\xE1vel?", "nao-conforme", "Seis registros de inspe\xE7\xE3o final do m\xEAs sem assinatura do inspetor.", 14],
        ["10.2", "As n\xE3o conformidades t\xEAm an\xE1lise de causa e plano de a\xE7\xE3o?", "conforme", "Amostradas 8 NCs; todas com 5 porqu\xEAs preenchidos.", null],
        ["10.2", "A efic\xE1cia \xE9 verificada antes do encerramento da NC?", "observacao", "Verifica\xE7\xE3o feita, mas em duas NCs sem registro do crit\xE9rio usado.", null],
        ["9.2", "O programa anual de auditoria interna cobre todos os processos?", "conforme", "Programa aprovado com dez auditorias no ano.", null],
        ["9.3", "A an\xE1lise cr\xEDtica pela dire\xE7\xE3o aconteceu na periodicidade definida?", "conforme", "Ata da \xFAltima reuni\xE3o com as entradas obrigat\xF3rias.", null],
        ["5.2", "A pol\xEDtica da qualidade est\xE1 comunicada e dispon\xEDvel?", "conforme", "Publicada no site e afixada nas \xE1reas produtivas.", null]
      ]
    },
    {
      id: 5,
      code: "AI-" + CURRENT_YEAR + "-05",
      standard: "ISO 9001:2015",
      scope: "Log\xEDstica e expedi\xE7\xE3o: embalagem, confer\xEAncia de romaneio, carregamento e comprova\xE7\xE3o de entrega.",
      processIds: [7],
      auditorId: 7,
      plannedIn: -62,
      doneAgo: 60,
      items: [
        ["8.5.4", "A embalagem segue o padr\xE3o definido para a fam\xEDlia de pe\xE7a?", "conforme", "Conferidas 5 cargas contra a IT-05.", null],
        ["8.6", "O romaneio \xE9 conferido antes do carregamento?", "nao-conforme", "Confer\xEAncia feita por uma s\xF3 pessoa, contrariando a dupla checagem da IT-05.", 23],
        ["8.5.2", "A identifica\xE7\xE3o do lote se mant\xE9m leg\xEDvel at\xE9 a expedi\xE7\xE3o?", "observacao", "Etiqueta de duas caixas com impress\xE3o fraca.", null],
        ["9.1", "A pontualidade de entrega \xE9 medida e analisada?", "conforme", "Indicador mensal com meta de 96%.", null],
        ["8.5.4", "A carga \xE9 registrada em foto antes do fechamento do ve\xEDculo?", "conforme", "Registro fotogr\xE1fico arquivado por romaneio.", null],
        ["7.2", "O operador de empilhadeira tem treinamento de NR-11 vigente?", "conforme", "Tr\xEAs operadores com certificado dentro da validade.", null],
        ["7.5", "O comprovante de entrega \xE9 arquivado e recuper\xE1vel?", "conforme", "Canhoto digitalizado em at\xE9 48 horas.", null]
      ]
    },
    {
      id: 6,
      code: "AI-" + CURRENT_YEAR + "-06",
      standard: "ISO 9001:2015",
      scope: "Engenharia de produto e gest\xE3o de compet\xEAncia: altera\xE7\xE3o de projeto, matriz de treinamento e efic\xE1cia.",
      processIds: [2, 8],
      auditorId: 6,
      plannedIn: -6,
      // Sempre dentro do mês corrente: o KPI "auditorias no mês" precisa fazer sentido
      // mesmo quando a demonstração é aberta no dia 1.
      doneAgo: Math.max(0, Math.min(3, TODAY.getDate() - 1)),
      items: [
        ["8.3", "As entradas de projeto est\xE3o documentadas e aprovadas pelo cliente?", "conforme", "Tr\xEAs desenvolvimentos no semestre, todos com aprova\xE7\xE3o registrada.", null],
        ["8.3", "A altera\xE7\xE3o de engenharia \xE9 aprovada antes de chegar \xE0 produ\xE7\xE3o?", "nao-conforme", "Desenho revis\xE3o 5 liberado na c\xE9lula 1 sem aprova\xE7\xE3o registrada da altera\xE7\xE3o.", 17],
        ["8.3", "A valida\xE7\xE3o do primeiro lote \xE9 registrada antes da produ\xE7\xE3o seriada?", "conforme", "Relat\xF3rio dimensional completo anexado ao processo.", null],
        ["7.2", "A matriz de compet\xEAncia est\xE1 atualizada para todos os cargos?", "conforme", "Matriz revisada h\xE1 dois meses, com nove treinamentos mapeados.", null],
        ["7.2", "Os treinamentos obrigat\xF3rios est\xE3o dentro da validade?", "observacao", "Quatro colaboradores com reciclagem vencendo no pr\xF3ximo trimestre.", null],
        ["7.2", "A efic\xE1cia do treinamento \xE9 avaliada depois da aplica\xE7\xE3o?", "conforme", "Formul\xE1rio FR-03 preenchido pelo supervisor em 60 dias.", null],
        ["7.5", "Os desenhos obsoletos s\xE3o recolhidos dos postos de trabalho?", "conforme", "Recolhimento registrado na lista mestra.", null],
        ["6.2", "Os objetivos da qualidade t\xEAm meta, respons\xE1vel e prazo?", "conforme", "Doze indicadores com meta definida por processo.", null]
      ]
    },
    {
      id: 7,
      code: "AI-" + CURRENT_YEAR + "-07",
      standard: "ISO 9001:2015",
      scope: "Manuten\xE7\xE3o: plano preventivo, ordem de servi\xE7o, pe\xE7as cr\xEDticas e efeito sobre a capacidade do processo.",
      processIds: [6],
      auditorId: 5,
      plannedIn: 18,
      doneAgo: null,
      items: [
        ["8.1", "O plano de manuten\xE7\xE3o preventiva cobre todos os equipamentos cr\xEDticos?", "pendente", "", null],
        ["8.1", "As interven\xE7\xF5es s\xE3o registradas em ordem de servi\xE7o?", "pendente", "", null],
        ["8.5.1", "A libera\xE7\xE3o do equipamento ap\xF3s manuten\xE7\xE3o passa por verifica\xE7\xE3o?", "pendente", "", null],
        ["7.1.3", "As pe\xE7as de reposi\xE7\xE3o cr\xEDticas t\xEAm estoque m\xEDnimo definido?", "pendente", "", null],
        ["9.1", "O atendimento ao plano preventivo \xE9 medido mensalmente?", "pendente", "", null],
        ["7.2", "A equipe de manuten\xE7\xE3o tem treinamento de NR-12 vigente?", "pendente", "", null],
        ["7.5", "Os registros de manuten\xE7\xE3o ficam recuper\xE1veis por m\xE1quina?", "pendente", "", null]
      ]
    },
    {
      id: 8,
      code: "AI-" + CURRENT_YEAR + "-08",
      standard: "IATF 16949:2016",
      scope: "Produ\xE7\xE3o seriada automotiva: plano de controle, MSA e controle de mudan\xE7a de processo.",
      processIds: [4, 2],
      auditorId: 4,
      plannedIn: 46,
      doneAgo: null,
      items: [
        ["8.5.1.1", "O plano de controle cobre todas as caracter\xEDsticas especiais do cliente?", "pendente", "", null],
        ["7.1.5.1.1", "Os estudos de R&R est\xE3o dentro do crit\xE9rio de aceita\xE7\xE3o?", "pendente", "", null],
        ["8.5.6.1", "Toda mudan\xE7a de processo \xE9 aprovada antes da implanta\xE7\xE3o?", "pendente", "", null],
        ["9.1.1.1", "A capacidade do processo \xE9 monitorada nas caracter\xEDsticas cr\xEDticas?", "pendente", "", null],
        ["10.2.3", "O m\xE9todo de solu\xE7\xE3o de problemas \xE9 aplicado nas reclama\xE7\xF5es?", "pendente", "", null],
        ["8.3.5", "As sa\xEDdas de projeto atendem aos requisitos de manufatura?", "pendente", "", null]
      ]
    },
    {
      id: 9,
      code: "AI-" + CURRENT_YEAR + "-09",
      standard: "ISO 9001:2015",
      scope: "Pessoas e compet\xEAncia: plano anual de treinamento, qualifica\xE7\xE3o de operador e avalia\xE7\xE3o de efic\xE1cia.",
      processIds: [8],
      auditorId: 7,
      plannedIn: 74,
      doneAgo: null,
      items: [
        ["7.2", "O plano anual de treinamento foi cumprido no per\xEDodo?", "pendente", "", null],
        ["7.2", "A qualifica\xE7\xE3o do operador \xE9 registrada por equipamento?", "pendente", "", null],
        ["7.3", "A conscientiza\xE7\xE3o sobre a pol\xEDtica da qualidade alcan\xE7a todos os turnos?", "pendente", "", null],
        ["7.2", "A reciclagem dos treinamentos vencidos foi programada?", "pendente", "", null],
        ["9.1", "As horas de treinamento por colaborador s\xE3o medidas?", "pendente", "", null],
        ["7.5", "Os certificados de treinamento ficam arquivados e recuper\xE1veis?", "pendente", "", null]
      ]
    },
    {
      id: 10,
      code: "AI-" + CURRENT_YEAR + "-10",
      standard: "ISO 9001:2015",
      scope: "Garantia da qualidade e comercial: fechamento do ciclo anual antes da auditoria de manuten\xE7\xE3o externa.",
      processIds: [5, 1],
      auditorId: 6,
      plannedIn: 112,
      doneAgo: null,
      items: [
        ["9.2", "O programa anual de auditoria interna foi cumprido?", "pendente", "", null],
        ["9.3", "As sa\xEDdas da an\xE1lise cr\xEDtica viraram a\xE7\xE3o com respons\xE1vel e prazo?", "pendente", "", null],
        ["10.2", "As NCs do ano foram encerradas com verifica\xE7\xE3o de efic\xE1cia?", "pendente", "", null],
        ["6.1", "Os riscos levantados no in\xEDcio do ano foram reavaliados?", "pendente", "", null],
        ["9.1", "Os indicadores fora da meta t\xEAm a\xE7\xE3o associada?", "pendente", "", null],
        ["8.2", "A satisfa\xE7\xE3o do cliente foi analisada com o comercial?", "pendente", "", null],
        ["10.3", "As melhorias implantadas no ano est\xE3o registradas?", "pendente", "", null]
      ]
    }
  ];
  var auditItemId = 0;
  var AUDITS = AUDIT_SEEDS.map((a) => ({
    id: a.id,
    code: a.code,
    standard: a.standard,
    scope: a.scope,
    processIds: [...a.processIds],
    auditorId: a.auditorId,
    plannedFor: daysAhead(a.plannedIn),
    doneAt: a.doneAgo === null ? null : daysAgo(a.doneAgo),
    items: a.items.map(([requirement, question, result, note, ncId]) => ({
      id: ++auditItemId,
      requirement,
      question,
      result,
      note,
      ncId
    }))
  }));
  var NC_SEEDS = [
    // ---- Abertas: registro feito, análise ainda não começou ----
    {
      id: 1,
      title: "Pe\xE7a entregue com rebarba na face usinada",
      description: "O cliente recusou 42 pe\xE7as do lote 8841 por rebarba na face de apoio. As pe\xE7as passaram pela inspe\xE7\xE3o final sem apontamento.",
      processId: 4,
      origin: "cliente",
      severity: "alta",
      openedAgo: 4,
      dueIn: 26,
      openedById: 2,
      anonymous: false,
      location: "C\xE9lula de usinagem 2 \u2014 lote 8841",
      evidence: "Relat\xF3rio de recusa do cliente e 6 pe\xE7as devolvidas para an\xE1lise.",
      whys: [],
      cause: null,
      actions: [],
      eff: null,
      auditId: null
    },
    {
      id: 2,
      title: "Vazamento de fluido de corte no piso da c\xE9lula 2",
      description: "Po\xE7a de fluido embaixo do centro de usinagem, com risco de escorreg\xE3o na passagem entre as m\xE1quinas. O reservat\xF3rio parece estar transbordando no ciclo de retorno.",
      processId: 6,
      origin: "publico",
      severity: "media",
      openedAgo: 2,
      dueIn: 28,
      openedById: null,
      anonymous: true,
      location: "C\xE9lula de usinagem 2 \u2014 CNC-04",
      evidence: "Foto enviada pelo formul\xE1rio p\xFAblico de reporte.",
      whys: [],
      cause: null,
      actions: [],
      eff: null,
      auditId: null
    },
    {
      id: 3,
      title: "Lote recebido sem certificado de mat\xE9ria-prima",
      description: "A corrida 55-2214 do a\xE7o SAE 1045 chegou sem o certificado de composi\xE7\xE3o. O material foi identificado e segregado no recebimento.",
      processId: 3,
      origin: "fornecedor",
      severity: "alta",
      openedAgo: 6,
      dueIn: 24,
      openedById: 23,
      anonymous: false,
      location: "\xC1rea de recebimento \u2014 palete 12",
      evidence: "Nota fiscal 44.812 sem anexo de certificado; registro da IT-02 em branco.",
      whys: [],
      cause: null,
      actions: [],
      eff: null,
      auditId: null
    },
    {
      id: 4,
      title: "Etiqueta de lote ileg\xEDvel depois da lavagem das pe\xE7as",
      description: "A identifica\xE7\xE3o do lote sai borrada quando a caixa passa pela lavadora, o que obriga a conferir a rastreabilidade pelo romaneio.",
      processId: 4,
      origin: "processo",
      severity: "baixa",
      openedAgo: 9,
      dueIn: 51,
      openedById: 13,
      anonymous: false,
      location: "Lavadora \u2014 sa\xEDda da c\xE9lula 3",
      evidence: "Duas etiquetas ileg\xEDveis retiradas das caixas do lote 8903.",
      whys: [],
      cause: null,
      actions: [],
      eff: null,
      auditId: null
    },
    {
      id: 5,
      title: "Carregamento fora da janela combinada com o cliente",
      description: "O ve\xEDculo chegou para coleta \xE0s 7h, mas o carregamento s\xF3 come\xE7ou \xE0s 11h40 por falta de confer\xEAncia do romaneio.",
      processId: 7,
      origin: "publico",
      severity: "media",
      openedAgo: 3,
      dueIn: 27,
      openedById: 25,
      anonymous: false,
      location: "Doca de expedi\xE7\xE3o",
      evidence: "Registro de portaria com entrada \xE0s 7h02 e sa\xEDda \xE0s 13h15.",
      whys: [],
      cause: null,
      actions: [],
      eff: null,
      auditId: null
    },
    // ---- Em análise: causa em investigação, sem plano de ação ----
    {
      id: 6,
      title: "Diverg\xEAncia dimensional na cota 12,50 mm do item 7743",
      description: "Tr\xEAs pe\xE7as do lote 8790 sa\xEDram com 12,58 mm na cota controlada, acima da toler\xE2ncia de mais ou menos 0,02 mm.",
      processId: 4,
      origin: "processo",
      severity: "alta",
      openedAgo: 21,
      dueIn: 9,
      openedById: 5,
      anonymous: false,
      location: "C\xE9lula de usinagem 1 \u2014 CNC-02",
      evidence: "Relat\xF3rio dimensional 8790-03 e registro de inspe\xE7\xE3o por amostragem.",
      whys: [
        "As pe\xE7as sa\xEDram acima da toler\xE2ncia na cota de 12,50 mm.",
        "A ferramenta de acabamento estava com desgaste al\xE9m do previsto."
      ],
      cause: null,
      actions: [],
      eff: null,
      auditId: null
    },
    {
      id: 7,
      title: "Embalagem chegou molhada na entrega do cliente Agrimec",
      description: "Duas caixas do romaneio 4471 chegaram encharcadas e com oxida\xE7\xE3o superficial em parte das pe\xE7as.",
      processId: 7,
      origin: "cliente",
      severity: "media",
      openedAgo: 18,
      dueIn: 12,
      openedById: 24,
      anonymous: false,
      location: "Transporte \u2014 rota Jundia\xED/Piracicaba",
      evidence: "Fotos do recebimento do cliente e canhoto com ressalva.",
      whys: [
        "As caixas chegaram molhadas ao cliente.",
        "A carga ficou exposta \xE0 chuva durante a espera na doca.",
        "A lona do ve\xEDculo estava rasgada e n\xE3o foi conferida no carregamento."
      ],
      cause: "meio-ambiente",
      actions: [],
      eff: null,
      auditId: null
    },
    {
      id: 8,
      title: "Paqu\xEDmetro em uso na inspe\xE7\xE3o final com calibra\xE7\xE3o vencida",
      description: "O paqu\xEDmetro PQ-118 seguia em uso na bancada de inspe\xE7\xE3o com o certificado vencido h\xE1 40 dias, medindo lotes j\xE1 liberados.",
      processId: 5,
      origin: "auditoria",
      severity: "alta",
      openedAgo: 120,
      dueIn: -90,
      openedById: 4,
      anonymous: false,
      location: "Bancada de inspe\xE7\xE3o final",
      evidence: "Certificado 2210-118 vencido e etiqueta de calibra\xE7\xE3o desatualizada no instrumento.",
      whys: [
        "O instrumento foi usado com a calibra\xE7\xE3o vencida.",
        "A etiqueta do instrumento n\xE3o foi conferida antes do uso.",
        "O controle de validade est\xE1 numa planilha que ningu\xE9m abre no dia a dia.",
        "N\xE3o existe aviso autom\xE1tico de vencimento para o inspetor."
      ],
      cause: "medida",
      actions: [],
      eff: null,
      auditId: 4
    },
    {
      id: 9,
      title: "Pedido aceito sem an\xE1lise cr\xEDtica registrada",
      description: "O pedido 9912 entrou em produ\xE7\xE3o sem o registro de an\xE1lise cr\xEDtica exigido pela PQ-08, e o prazo prometido n\xE3o foi confirmado com a programa\xE7\xE3o.",
      processId: 1,
      origin: "processo",
      severity: "media",
      openedAgo: 14,
      dueIn: 16,
      openedById: 2,
      anonymous: false,
      location: "Comercial \u2014 proposta 9912",
      evidence: "Pasta do pedido sem o formul\xE1rio de an\xE1lise cr\xEDtica preenchido.",
      whys: ["O pedido entrou em produ\xE7\xE3o sem an\xE1lise cr\xEDtica registrada."],
      cause: null,
      actions: [],
      eff: null,
      auditId: null
    },
    {
      id: 10,
      title: "Operador assumiu a CNC-04 sem qualifica\xE7\xE3o registrada",
      description: "Um operador do turno da noite assumiu o centro de usinagem sem o registro de qualifica\xE7\xE3o para o equipamento na matriz de compet\xEAncia.",
      processId: 8,
      origin: "processo",
      severity: "alta",
      openedAgo: 26,
      dueIn: 4,
      openedById: 4,
      anonymous: false,
      location: "C\xE9lula de usinagem 2 \u2014 turno 3",
      evidence: "Escala do turno cruzada com a matriz de compet\xEAncia de mar\xE7o.",
      whys: [
        "O operador assumiu a m\xE1quina sem qualifica\xE7\xE3o registrada.",
        "A escala foi remontada \xE0s pressas por causa de um afastamento.",
        "A supervis\xE3o n\xE3o tem a matriz de compet\xEAncia \xE0 m\xE3o na hora de montar a escala.",
        "A matriz s\xF3 existe no arquivo do RH, atualizada uma vez por m\xEAs.",
        "Nunca foi definido quem confere a qualifica\xE7\xE3o antes de publicar a escala."
      ],
      cause: "mao-de-obra",
      actions: [],
      eff: null,
      auditId: null
    },
    {
      id: 11,
      title: "Lote de tratamento t\xE9rmico com dureza abaixo do especificado",
      description: "O laudo do fornecedor apontou 38 HRC no lote 3312, abaixo dos 42 a 46 HRC exigidos no desenho.",
      processId: 3,
      origin: "fornecedor",
      severity: "alta",
      openedAgo: 33,
      dueIn: -3,
      openedById: 23,
      anonymous: false,
      location: "Recebimento \u2014 lote 3312 (fornecedor T\xEAmpera Vale)",
      evidence: "Laudo de dureza do fornecedor e ensaio de contraprova do laborat\xF3rio interno.",
      whys: [
        "O lote voltou do tratamento t\xE9rmico com dureza abaixo do especificado.",
        "O forno do fornecedor operou com o ciclo de revenimento mais longo que o padr\xE3o."
      ],
      cause: "material",
      actions: [],
      eff: null,
      auditId: null
    },
    {
      id: 12,
      title: "Ru\xEDdo acima do esperado no exaustor da c\xE9lula 3",
      description: "O exaustor passou a apresentar ru\xEDdo alto e trepida\xE7\xE3o no in\xEDcio do turno, o que sugere folga no mancal.",
      processId: 6,
      origin: "publico",
      severity: "baixa",
      openedAgo: 11,
      dueIn: 49,
      openedById: null,
      anonymous: true,
      location: "C\xE9lula de usinagem 3 \u2014 exaustor EX-03",
      evidence: "Reporte an\xF4nimo pelo formul\xE1rio p\xFAblico, com registro do hor\xE1rio.",
      whys: ["O exaustor est\xE1 com ru\xEDdo e trepida\xE7\xE3o fora do normal."],
      cause: null,
      actions: [],
      eff: null,
      auditId: null
    },
    // ---- Em ação: plano aberto, com prazos correndo (alguns vencidos) ----
    {
      id: 13,
      title: "Refugo acima da meta na fam\xEDlia de flanges",
      description: "O \xEDndice de refugo da fam\xEDlia FL-200 chegou a 3,8% no m\xEAs, contra a meta de 1,5%, concentrado no acabamento do di\xE2metro interno.",
      processId: 4,
      origin: "processo",
      severity: "alta",
      openedAgo: 48,
      dueIn: -18,
      openedById: 5,
      anonymous: false,
      location: "C\xE9lula de usinagem 1 \u2014 fam\xEDlia FL-200",
      evidence: "Relat\xF3rio mensal de refugo por fam\xEDlia e 18 pe\xE7as refugadas separadas.",
      whys: [
        "O refugo da fam\xEDlia FL-200 passou de duas vezes a meta.",
        "O di\xE2metro interno sai fora de toler\xE2ncia no fim da vida da ferramenta.",
        "A troca de ferramenta \xE9 feita por percep\xE7\xE3o do operador, n\xE3o por contagem de pe\xE7as.",
        "O plano de controle n\xE3o define o intervalo de troca por quantidade produzida.",
        "A revis\xE3o do plano de controle n\xE3o incluiu a fam\xEDlia FL-200 depois da mudan\xE7a de insumo."
      ],
      cause: "metodo",
      actions: [
        ["contencao", "Inspecionar 100% do estoque em processo da fam\xEDlia FL-200 antes da libera\xE7\xE3o.", 5, -40, 41, "Registro de inspe\xE7\xE3o 100% anexado \xE0 ordem 8814."],
        ["corretiva", "Definir intervalo de troca de ferramenta por contagem de pe\xE7as e incluir no plano de controle.", 8, -12, null, ""],
        ["preventiva", "Estender o crit\xE9rio de troca por contagem \xE0s demais fam\xEDlias usinadas na c\xE9lula 1.", 8, 22, null, ""]
      ],
      eff: null,
      auditId: null
    },
    {
      id: 14,
      title: "Registros de inspe\xE7\xE3o final sem assinatura do inspetor",
      description: "Seis registros de libera\xE7\xE3o do m\xEAs estavam sem a assinatura do respons\xE1vel, contrariando o crit\xE9rio da IT-03.",
      processId: 5,
      origin: "auditoria",
      severity: "media",
      openedAgo: 118,
      dueIn: -58,
      openedById: 4,
      anonymous: false,
      location: "Inspe\xE7\xE3o final \u2014 registros de maio",
      evidence: "Seis formul\xE1rios FR-04 sem assinatura, apontados no checklist da auditoria interna.",
      whys: [
        "Seis registros de libera\xE7\xE3o ficaram sem assinatura.",
        "O inspetor preenche o formul\xE1rio em papel e assina s\xF3 no fim do turno.",
        "No fim do turno o formul\xE1rio j\xE1 foi arquivado por outra pessoa."
      ],
      cause: "metodo",
      actions: [
        ["corretiva", "Recuperar e assinar os seis registros pendentes com o inspetor respons\xE1vel.", 5, -80, 82, "Registros regularizados e arquivados na pasta de maio."],
        ["preventiva", "Migrar o registro de libera\xE7\xE3o para o formul\xE1rio digital com assinatura no ato.", 6, -30, null, ""]
      ],
      eff: null,
      auditId: 4
    },
    {
      id: 15,
      title: "Pe\xE7a expedida com nota fiscal de outro cliente",
      description: "A caixa do romaneio 4502 saiu com a nota do cliente Metalex, mas com pe\xE7as do pedido da Agrimec. O erro foi identificado na confer\xEAncia do cliente.",
      processId: 7,
      origin: "cliente",
      severity: "critica",
      openedAgo: 30,
      dueIn: 0,
      openedById: 24,
      anonymous: false,
      location: "Doca de expedi\xE7\xE3o \u2014 romaneio 4502",
      evidence: "Nota 44.902 e foto da etiqueta da caixa enviada pelo cliente.",
      whys: [
        "A carga saiu com nota fiscal de outro cliente.",
        "As duas cargas estavam paradas na mesma posi\xE7\xE3o da doca.",
        "A posi\xE7\xE3o da doca n\xE3o tem identifica\xE7\xE3o por pedido.",
        "A IT-05 n\xE3o prev\xEA marca\xE7\xE3o de posi\xE7\xE3o para carga em espera."
      ],
      cause: "metodo",
      actions: [
        ["contencao", "Refazer a expedi\xE7\xE3o das duas cargas e comunicar formalmente os dois clientes.", 24, -25, 26, "Carga corrigida no mesmo dia e e-mail de retorno arquivado."],
        ["corretiva", "Marcar as posi\xE7\xF5es da doca por pedido e conferir a nota contra a etiqueta antes do fechamento.", 24, 5, null, ""],
        ["preventiva", "Incluir a dupla confer\xEAncia de nota e etiqueta na revis\xE3o da IT-05.", 1, 20, null, ""]
      ],
      eff: null,
      auditId: null
    },
    {
      id: 16,
      title: "Plano de manuten\xE7\xE3o preventiva atrasado em quatro m\xE1quinas",
      description: "Quatro equipamentos cr\xEDticos est\xE3o com a preventiva vencida h\xE1 mais de 60 dias, e o indicador de atendimento ao plano caiu para 76%.",
      processId: 6,
      origin: "processo",
      severity: "alta",
      openedAgo: 40,
      dueIn: -10,
      openedById: 10,
      anonymous: false,
      location: "Manuten\xE7\xE3o \u2014 CNC-01, CNC-04, TRN-05 e RET-02",
      evidence: "Relat\xF3rio do plano preventivo com quatro ordens vencidas.",
      whys: [
        "Quatro m\xE1quinas ficaram com a preventiva vencida.",
        "A equipe de manuten\xE7\xE3o passou o m\xEAs atendendo corretivas.",
        "As corretivas cresceram porque o preventivo j\xE1 vinha atrasado do trimestre anterior.",
        "O plano foi montado com a equipe completa, mas duas vagas seguem abertas."
      ],
      cause: "mao-de-obra",
      actions: [
        ["corretiva", "Contratar apoio externo para zerar as quatro preventivas vencidas.", 10, -25, null, ""],
        ["preventiva", "Repactuar o plano preventivo com a capacidade real da equipe e revisar mensalmente.", 10, 15, null, ""]
      ],
      eff: null,
      auditId: null
    },
    {
      id: 17,
      title: "Desenho revis\xE3o 5 liberado na produ\xE7\xE3o sem aprova\xE7\xE3o da altera\xE7\xE3o",
      description: "A c\xE9lula 1 recebeu o desenho do item 4410 na revis\xE3o 5 sem o registro de aprova\xE7\xE3o da altera\xE7\xE3o de engenharia exigido pela PQ-09.",
      processId: 2,
      origin: "auditoria",
      severity: "alta",
      openedAgo: 3,
      dueIn: 27,
      openedById: 6,
      anonymous: false,
      location: "Engenharia de produto \u2014 item 4410",
      evidence: "Desenho revis\xE3o 5 no posto e lista mestra sem o registro de aprova\xE7\xE3o.",
      whys: [
        "O desenho foi liberado para a produ\xE7\xE3o sem aprova\xE7\xE3o registrada.",
        "A altera\xE7\xE3o foi combinada por telefone com o cliente e enviada direto ao ch\xE3o de f\xE1brica.",
        "O fluxo de aprova\xE7\xE3o n\xE3o \xE9 obrigat\xF3rio no envio de desenho."
      ],
      cause: "metodo",
      actions: [
        ["corretiva", "Regularizar a aprova\xE7\xE3o da revis\xE3o 5 e conferir os lotes produzidos com o desenho anterior.", 8, 10, null, ""],
        ["preventiva", "Bloquear a libera\xE7\xE3o de desenho sem aprova\xE7\xE3o registrada na lista mestra.", 9, 25, null, ""]
      ],
      eff: null,
      auditId: 6
    },
    {
      id: 18,
      title: "Instrumento de medi\xE7\xE3o sem identifica\xE7\xE3o de calibra\xE7\xE3o",
      description: "Dois rel\xF3gios comparadores em uso na c\xE9lula 3 estavam sem etiqueta de calibra\xE7\xE3o, impedindo confirmar a validade no posto.",
      processId: 5,
      origin: "processo",
      severity: "media",
      openedAgo: 20,
      dueIn: 10,
      openedById: 7,
      anonymous: false,
      location: "C\xE9lula de usinagem 3 \u2014 bancada de processo",
      evidence: "Fotos dos dois instrumentos sem etiqueta e invent\xE1rio de calibra\xE7\xE3o.",
      whys: [
        "Dois instrumentos estavam sem identifica\xE7\xE3o de calibra\xE7\xE3o.",
        "A etiqueta se solta com o contato do fluido de corte."
      ],
      cause: "material",
      actions: [
        ["corretiva", "Reidentificar os dois instrumentos e conferir o invent\xE1rio completo da c\xE9lula 3.", 7, 3, null, ""],
        ["preventiva", "Trocar o modelo de etiqueta por uma resistente a fluido de corte.", 7, 18, null, ""]
      ],
      eff: null,
      auditId: null
    },
    {
      id: 19,
      title: "Atraso recorrente de entrega no cliente Agrimec",
      description: "Tr\xEAs das \xFAltimas cinco entregas ao cliente sa\xEDram com atraso m\xE9dio de dois dias, e a pontualidade do m\xEAs caiu para 90%.",
      processId: 7,
      origin: "cliente",
      severity: "alta",
      openedAgo: 36,
      dueIn: -6,
      openedById: 2,
      anonymous: false,
      location: "Log\xEDstica \u2014 carteira Agrimec",
      evidence: "Comparativo de data prometida e data de entrega das cinco \xFAltimas remessas.",
      whys: [
        "As entregas do cliente est\xE3o saindo com atraso.",
        "A produ\xE7\xE3o libera o lote perto do fim da janela de coleta.",
        "A programa\xE7\xE3o da produ\xE7\xE3o usa o prazo comercial, n\xE3o o prazo de expedi\xE7\xE3o.",
        "O prazo do pedido \xE9 fechado sem descontar o tempo de embalagem e coleta."
      ],
      cause: "metodo",
      actions: [
        ["corretiva", "Recalcular o prazo comercial descontando embalagem e coleta na an\xE1lise cr\xEDtica do pedido.", 2, -8, null, ""],
        ["corretiva", "Antecipar a libera\xE7\xE3o do lote da carteira Agrimec em um dia \xFAtil.", 11, -2, 4, "Programa\xE7\xE3o alterada na semana 34, com registro na reuni\xE3o de produ\xE7\xE3o."],
        ["preventiva", "Revisar a PQ-08 para incluir o tempo de expedi\xE7\xE3o no prazo prometido.", 2, 24, null, ""]
      ],
      eff: null,
      auditId: null
    },
    {
      id: 20,
      title: "Material reprovado sem segrega\xE7\xE3o na \xE1rea de recebimento",
      description: "Dois paletes reprovados na inspe\xE7\xE3o de recebimento estavam junto ao estoque liberado, sem identifica\xE7\xE3o de bloqueio.",
      processId: 3,
      origin: "auditoria",
      severity: "media",
      openedAgo: 238,
      dueIn: -208,
      openedById: 6,
      anonymous: false,
      location: "\xC1rea de recebimento \u2014 corredor B",
      evidence: "Fotos dos dois paletes sem identifica\xE7\xE3o, registradas na auditoria interna.",
      whys: [
        "Material reprovado ficou junto do estoque liberado.",
        "A \xE1rea de bloqueio estava ocupada por embalagem retorn\xE1vel.",
        "A \xE1rea de bloqueio n\xE3o tem tamanho definido no leiaute."
      ],
      cause: "meio-ambiente",
      actions: [
        ["contencao", "Identificar e mover os dois paletes para a \xE1rea de bloqueio no mesmo dia.", 23, -230, 236, "Registro fotogr\xE1fico do material bloqueado e identificado."],
        ["corretiva", "Redefinir a \xE1rea de bloqueio no leiaute do recebimento, com demarca\xE7\xE3o no piso.", 23, -180, null, ""]
      ],
      eff: null,
      auditId: 2
    },
    {
      id: 21,
      title: "Falta de registro de temperatura no tratamento superficial",
      description: "O registro de temperatura do banho de fosfatiza\xE7\xE3o ficou em branco em quatro turnos, impedindo comprovar o processo dos lotes tratados.",
      processId: 4,
      origin: "processo",
      severity: "media",
      openedAgo: 95,
      dueIn: -35,
      openedById: 5,
      anonymous: false,
      location: "Tratamento superficial \u2014 banho 2",
      evidence: "Planilha de acompanhamento com quatro turnos sem preenchimento.",
      whys: [
        "O registro de temperatura ficou em branco em quatro turnos.",
        "O operador anota a temperatura no fim do turno, de mem\xF3ria.",
        "O term\xF4metro fica longe do posto de trabalho."
      ],
      cause: "maquina",
      actions: [
        ["corretiva", "Instalar indicador de temperatura vis\xEDvel no posto do banho 2.", 10, -60, 58, "Nota fiscal do indicador e foto da instala\xE7\xE3o."],
        ["preventiva", "Treinar os tr\xEAs turnos no preenchimento por hora do registro de processo.", 4, -45, 44, "Lista de presen\xE7a dos tr\xEAs turnos."]
      ],
      eff: [12, false, "Dois turnos voltaram a deixar o registro incompleto na semana seguinte. A a\xE7\xE3o n\xE3o sustentou o resultado; \xE9 preciso rever o m\xE9todo de registro."],
      auditId: null
    },
    // ---- Aguardando eficácia: plano concluído, verificação pendente ----
    {
      id: 22,
      title: "Troca de ferramenta fora do intervalo previsto gerando refugo",
      description: "O refugo por acabamento subiu na c\xE9lula 4 depois que a troca de ferramenta passou a ser feita fora do intervalo do plano de controle.",
      processId: 4,
      origin: "processo",
      severity: "alta",
      openedAgo: 74,
      dueIn: -14,
      openedById: 5,
      anonymous: false,
      location: "C\xE9lula de usinagem 4 \u2014 CNC-07",
      evidence: "Hist\xF3rico de refugo por turno e registro de troca de ferramenta.",
      whys: [
        "O refugo por acabamento subiu na c\xE9lula 4.",
        "A ferramenta ficou em uso al\xE9m do intervalo previsto.",
        "O contador de pe\xE7as da m\xE1quina estava desabilitado.",
        "O contador foi zerado numa manuten\xE7\xE3o e n\xE3o voltou a ser configurado."
      ],
      cause: "maquina",
      actions: [
        ["corretiva", "Reconfigurar o contador de pe\xE7as da CNC-07 e conferir nas demais m\xE1quinas da c\xE9lula.", 10, -50, 47, "Ordem de servi\xE7o 2291 conclu\xEDda, com teste de contagem."],
        ["preventiva", "Incluir a confer\xEAncia do contador na libera\xE7\xE3o de equipamento ap\xF3s manuten\xE7\xE3o.", 10, -35, 31, "PQ-10 revisada com o item de verifica\xE7\xE3o inclu\xEDdo."]
      ],
      eff: null,
      auditId: null
    },
    {
      id: 23,
      title: "Romaneio conferido por uma s\xF3 pessoa",
      description: "A confer\xEAncia do romaneio vinha sendo feita por um \xFAnico conferente, contrariando a dupla checagem prevista na IT-05.",
      processId: 7,
      origin: "auditoria",
      severity: "media",
      openedAgo: 58,
      dueIn: 2,
      openedById: 7,
      anonymous: false,
      location: "Expedi\xE7\xE3o \u2014 confer\xEAncia de carga",
      evidence: "Cinco romaneios do per\xEDodo com uma \xFAnica assinatura de confer\xEAncia.",
      whys: [
        "O romaneio foi conferido por uma pessoa s\xF3.",
        "O segundo conferente foi remanejado para o invent\xE1rio.",
        "O remanejamento n\xE3o considerou a exig\xEAncia de dupla confer\xEAncia."
      ],
      cause: "mao-de-obra",
      actions: [
        ["corretiva", "Recompor a dupla de confer\xEAncia na expedi\xE7\xE3o em todos os turnos.", 24, -40, 38, "Escala de expedi\xE7\xE3o atualizada e publicada."],
        ["preventiva", "Bloquear o fechamento do romaneio sem as duas assinaturas no sistema.", 25, -20, 16, "Campo obrigat\xF3rio configurado e testado com dois romaneios."]
      ],
      eff: null,
      auditId: 5
    },
    {
      id: 24,
      title: "Cliente recebeu pe\xE7a com oxida\xE7\xE3o superficial",
      description: "O cliente Metalex recusou 120 pe\xE7as por oxida\xE7\xE3o leve na superf\xEDcie usinada, aparecida durante o transporte.",
      processId: 7,
      origin: "cliente",
      severity: "alta",
      openedAgo: 86,
      dueIn: -26,
      openedById: 2,
      anonymous: false,
      location: "Expedi\xE7\xE3o \u2014 romaneio 4388",
      evidence: "Fotos do recebimento do cliente e amostra de 6 pe\xE7as devolvidas.",
      whys: [
        "As pe\xE7as chegaram ao cliente com oxida\xE7\xE3o superficial.",
        "O \xF3leo protetivo aplicado n\xE3o cobriu toda a superf\xEDcie usinada.",
        "A aplica\xE7\xE3o era feita por borrifador manual, sem padr\xE3o de cobertura.",
        "A IT-05 n\xE3o definia o m\xE9todo nem a quantidade de protetivo por pe\xE7a."
      ],
      cause: "metodo",
      actions: [
        ["contencao", "Reprocessar e reenviar as 120 pe\xE7as recusadas com nova prote\xE7\xE3o.", 24, -70, 72, "Romaneio 4402 com aceite do cliente."],
        ["corretiva", "Padronizar a aplica\xE7\xE3o do protetivo por imers\xE3o, com tempo definido.", 8, -50, 52, "IT-05 revisada e treinamento aplicado na expedi\xE7\xE3o."],
        ["preventiva", "Incluir teste de n\xE9voa salina por amostragem nas fam\xEDlias expostas ao transporte longo.", 5, -30, 27, "Dois ensaios realizados no laborat\xF3rio parceiro, com laudo arquivado."]
      ],
      eff: null,
      auditId: null
    },
    {
      id: 25,
      title: "Operador com treinamento de NR-12 vencido em opera\xE7\xE3o",
      description: "Dois operadores do turno 2 seguiam operando centro de usinagem com o treinamento de seguran\xE7a em m\xE1quinas vencido h\xE1 mais de 90 dias.",
      processId: 8,
      origin: "processo",
      severity: "critica",
      openedAgo: 64,
      dueIn: -4,
      openedById: 4,
      anonymous: false,
      location: "C\xE9lula de usinagem 3 \u2014 turno 2",
      evidence: "Matriz de compet\xEAncia cruzada com a escala do turno 2.",
      whys: [
        "Dois operadores atuaram com o treinamento de NR-12 vencido.",
        "A reciclagem estava prevista para o semestre anterior e n\xE3o foi realizada.",
        "O plano anual de treinamento n\xE3o foi refeito depois do corte de or\xE7amento.",
        "Ningu\xE9m acompanha o vencimento dos treinamentos fora da revis\xE3o anual da matriz."
      ],
      cause: "mao-de-obra",
      actions: [
        ["contencao", "Afastar os dois operadores da opera\xE7\xE3o aut\xF4noma at\xE9 a reciclagem.", 11, -60, 61, "Registro de remanejamento assinado pela supervis\xE3o."],
        ["corretiva", "Aplicar a reciclagem de NR-12 nos dois operadores e nos demais com vencimento no trimestre.", 4, -30, 26, "Certificados dos oito participantes arquivados."]
      ],
      eff: null,
      auditId: null
    },
    {
      id: 26,
      title: "Diverg\xEAncia entre plano de controle e instru\xE7\xE3o de inspe\xE7\xE3o",
      description: "O plano de controle do item 4410 exigia ensaio de dureza por amostragem que n\xE3o constava na instru\xE7\xE3o de inspe\xE7\xE3o final.",
      processId: 5,
      origin: "processo",
      severity: "media",
      openedAgo: 100,
      dueIn: -40,
      openedById: 7,
      anonymous: false,
      location: "Inspe\xE7\xE3o final \u2014 item 4410",
      evidence: "Plano de controle revis\xE3o 4 comparado com a IT-03 revis\xE3o 3.",
      whys: [
        "O ensaio previsto no plano de controle n\xE3o era executado na inspe\xE7\xE3o final.",
        "A instru\xE7\xE3o de inspe\xE7\xE3o n\xE3o foi atualizada junto com o plano de controle.",
        "A revis\xE3o do plano de controle n\xE3o dispara revis\xE3o dos documentos ligados."
      ],
      cause: "metodo",
      actions: [
        ["corretiva", "Atualizar a IT-03 com o ensaio de dureza por amostragem e treinar a inspe\xE7\xE3o.", 5, -70, 66, "IT-03 revis\xE3o 4 aprovada e lista de presen\xE7a do treinamento."],
        ["preventiva", "Incluir a lista de documentos ligados no cabe\xE7alho de cada plano de controle.", 8, -45, 43, "Modelo de plano de controle atualizado na lista mestra."]
      ],
      eff: null,
      auditId: null
    },
    {
      id: 27,
      title: "Fornecedor sem reavalia\xE7\xE3o anual documentada",
      description: "Dois fornecedores cr\xEDticos seguiam ativos sem a reavalia\xE7\xE3o anual exigida pela PQ-07.",
      processId: 3,
      origin: "processo",
      severity: "media",
      openedAgo: 110,
      dueIn: -50,
      openedById: 23,
      anonymous: false,
      location: "Suprimentos \u2014 cadastro de fornecedores",
      evidence: "Cadastro dos dois fornecedores com a \xFAltima avalia\xE7\xE3o de 26 meses atr\xE1s.",
      whys: [
        "Dois fornecedores cr\xEDticos ficaram sem reavalia\xE7\xE3o anual.",
        "A reavalia\xE7\xE3o depende de puxar os dados de aprova\xE7\xE3o de lote manualmente.",
        "A rotina de reavalia\xE7\xE3o n\xE3o tem data fixa no calend\xE1rio do processo."
      ],
      cause: "metodo",
      actions: [
        ["corretiva", "Reavaliar os dois fornecedores com base no \xEDndice de aprova\xE7\xE3o de lote dos \xFAltimos 12 meses.", 23, -80, 76, "Fichas de reavalia\xE7\xE3o assinadas e arquivadas."],
        ["preventiva", "Fixar a reavalia\xE7\xE3o no calend\xE1rio do processo, sempre no primeiro m\xEAs do semestre.", 23, -55, 51, "Calend\xE1rio do processo publicado com a rotina inclu\xEDda."]
      ],
      eff: null,
      auditId: null
    },
    // ---- Encerradas: eficácia verificada e comprovada ----
    {
      id: 28,
      title: "Trinca detectada na inspe\xE7\xE3o final do item 2208",
      description: "Pe\xE7as do lote 8611 apresentaram trinca na regi\xE3o do rasgo de chaveta, identificada por ensaio visual com l\xEDquido penetrante.",
      processId: 4,
      origin: "processo",
      severity: "critica",
      openedAgo: 200,
      dueIn: -170,
      openedById: 5,
      anonymous: false,
      location: "Inspe\xE7\xE3o final \u2014 lote 8611",
      evidence: "Laudo de l\xEDquido penetrante e 4 pe\xE7as segregadas para an\xE1lise.",
      whys: [
        "Pe\xE7as do lote apresentaram trinca no rasgo de chaveta.",
        "O avan\xE7o da fresa estava acima do par\xE2metro do plano de processo.",
        "O programa CNC usado era uma c\xF3pia antiga, sem a corre\xE7\xE3o de avan\xE7o.",
        "Os programas ficavam em pasta compartilhada, sem controle de vers\xE3o."
      ],
      cause: "maquina",
      actions: [
        ["contencao", "Bloquear o lote 8611 e inspecionar 100% das pe\xE7as em estoque.", 5, -190, 192, "Registro de bloqueio e relat\xF3rio de inspe\xE7\xE3o 100%."],
        ["corretiva", "Publicar os programas CNC em reposit\xF3rio com vers\xE3o e liberar s\xF3 o programa aprovado.", 8, -170, 168, "Reposit\xF3rio publicado e acesso configurado por c\xE9lula."],
        ["preventiva", "Conferir o n\xFAmero da vers\xE3o do programa na abertura de cada setup.", 11, -150, 149, "IT-01 revisada com o item de confer\xEAncia."]
      ],
      eff: [120, true, "Nenhuma reincid\xEAncia em 5 lotes seguintes da mesma fam\xEDlia e nenhuma diverg\xEAncia de vers\xE3o de programa nos \xFAltimos 60 dias."],
      auditId: null
    },
    {
      id: 29,
      title: "Quantidade a menor na entrega do cliente Metalex",
      description: "A entrega do romaneio 4290 saiu com 40 pe\xE7as a menos que o pedido, identificado na confer\xEAncia do cliente.",
      processId: 7,
      origin: "cliente",
      severity: "media",
      openedAgo: 175,
      dueIn: -145,
      openedById: 24,
      anonymous: false,
      location: "Expedi\xE7\xE3o \u2014 romaneio 4290",
      evidence: "Diverg\xEAncia entre a nota fiscal e a contagem do cliente, com foto das caixas.",
      whys: [
        "A carga saiu com quantidade menor que a pedida.",
        "A contagem foi feita por caixa cheia, e uma caixa estava incompleta.",
        "N\xE3o havia crit\xE9rio de confer\xEAncia para caixa fracionada."
      ],
      cause: "metodo",
      actions: [
        ["contencao", "Enviar a diferen\xE7a de 40 pe\xE7as em remessa complementar no dia seguinte.", 24, -170, 172, "Romaneio 4293 com aceite do cliente."],
        ["corretiva", "Definir etiqueta espec\xEDfica e confer\xEAncia unit\xE1ria para caixa fracionada.", 24, -150, 152, "IT-05 revisada e etiqueta amarela em uso."]
      ],
      eff: [110, true, "Nenhuma diverg\xEAncia de quantidade nas 14 remessas seguintes."],
      auditId: null
    },
    {
      id: 30,
      title: "Instru\xE7\xE3o de trabalho desatualizada em uso na c\xE9lula 4",
      description: "A c\xE9lula 4 operava com a IT-01 na revis\xE3o 3.0 enquanto a revis\xE3o vigente era a 4.0, com mudan\xE7a no crit\xE9rio de primeira pe\xE7a.",
      processId: 4,
      origin: "auditoria",
      severity: "media",
      openedAgo: 298,
      dueIn: -268,
      openedById: 5,
      anonymous: false,
      location: "C\xE9lula de usinagem 4 \u2014 posto de setup",
      evidence: "C\xF3pia da IT-01 revis\xE3o 3.0 encontrada no posto durante a auditoria.",
      whys: [
        "O posto operava com uma revis\xE3o antiga da instru\xE7\xE3o.",
        "A revis\xE3o nova foi distribu\xEDda por e-mail, sem recolher a c\xF3pia antiga.",
        "A PQ-01 n\xE3o previa comprova\xE7\xE3o de recolhimento da vers\xE3o obsoleta."
      ],
      cause: "metodo",
      actions: [
        ["corretiva", "Recolher todas as c\xF3pias obsoletas da IT-01 e substituir pela revis\xE3o vigente.", 5, -290, 292, "Lista de recolhimento assinada por posto."],
        ["preventiva", "Incluir na PQ-01 a comprova\xE7\xE3o de recolhimento antes de fechar a distribui\xE7\xE3o.", 1, -270, 271, "PQ-01 revis\xE3o 5.0 aprovada e publicada."]
      ],
      eff: [200, true, "Auditoria de acompanhamento n\xE3o encontrou nenhuma c\xF3pia obsoleta em circula\xE7\xE3o nos oito postos verificados."],
      auditId: 1
    },
    {
      id: 31,
      title: "Item novo liberado sem plano de amostragem definido",
      description: "O item 5120 entrou em produ\xE7\xE3o seriada sem plano de amostragem na inspe\xE7\xE3o final, e o primeiro lote foi liberado por confer\xEAncia visual.",
      processId: 5,
      origin: "processo",
      severity: "alta",
      openedAgo: 160,
      dueIn: -130,
      openedById: 7,
      anonymous: false,
      location: "Inspe\xE7\xE3o final \u2014 item 5120",
      evidence: "Ordem 8702 liberada sem registro dimensional por amostragem.",
      whys: [
        "O item entrou em produ\xE7\xE3o sem plano de amostragem.",
        "A engenharia liberou o processo antes de o plano de controle ficar pronto.",
        "A libera\xE7\xE3o de item novo n\xE3o tinha lista de verifica\xE7\xE3o obrigat\xF3ria."
      ],
      cause: "metodo",
      actions: [
        ["contencao", "Inspecionar 100% do primeiro lote do item 5120 antes da expedi\xE7\xE3o.", 7, -155, 156, "Relat\xF3rio de inspe\xE7\xE3o 100% arquivado na ordem 8702."],
        ["corretiva", "Criar lista de verifica\xE7\xE3o obrigat\xF3ria para libera\xE7\xE3o de item novo.", 8, -135, 133, "Formul\xE1rio FR-05 aprovado e em uso nos dois \xFAltimos lan\xE7amentos."]
      ],
      eff: [90, true, "Os quatro itens lan\xE7ados depois disso entraram com plano de controle e plano de amostragem aprovados antes do primeiro lote."],
      auditId: null
    },
    {
      id: 32,
      title: "Furo fora de posi\xE7\xE3o no item 4410",
      description: "Pe\xE7as do lote 8655 sa\xEDram com o furo de fixa\xE7\xE3o deslocado 0,3 mm, reprovadas no dispositivo de verifica\xE7\xE3o do cliente.",
      processId: 4,
      origin: "processo",
      severity: "alta",
      openedAgo: 145,
      dueIn: -115,
      openedById: 5,
      anonymous: false,
      location: "C\xE9lula de usinagem 1 \u2014 lote 8655",
      evidence: "Relat\xF3rio do dispositivo de verifica\xE7\xE3o e 8 pe\xE7as reprovadas.",
      whys: [
        "O furo saiu deslocado em rela\xE7\xE3o ao desenho.",
        "O dispositivo de fixa\xE7\xE3o estava com folga no batente.",
        "O batente sofreu desgaste e n\xE3o estava no plano de verifica\xE7\xE3o peri\xF3dica.",
        "O invent\xE1rio de dispositivos n\xE3o previa verifica\xE7\xE3o dimensional peri\xF3dica."
      ],
      cause: "maquina",
      actions: [
        ["contencao", "Segregar o lote 8655 e verificar 100% das pe\xE7as no dispositivo.", 5, -140, 141, "Registro de segrega\xE7\xE3o e relat\xF3rio de verifica\xE7\xE3o."],
        ["corretiva", "Recuperar o batente do dispositivo e registrar a verifica\xE7\xE3o dimensional.", 10, -125, 123, "Ordem de servi\xE7o 2188 com laudo dimensional do dispositivo."],
        ["preventiva", "Incluir os dispositivos de fixa\xE7\xE3o no plano de verifica\xE7\xE3o peri\xF3dica dos instrumentos.", 7, -110, 108, "Invent\xE1rio de calibra\xE7\xE3o ampliado com 14 dispositivos."]
      ],
      eff: [70, true, "Nenhuma pe\xE7a reprovada por posi\xE7\xE3o de furo nos 9 lotes seguintes do item 4410."],
      auditId: null
    },
    {
      id: 33,
      title: "Extintor obstru\xEDdo por embalagem na \xE1rea de expedi\xE7\xE3o",
      description: "O acesso a um extintor da expedi\xE7\xE3o estava bloqueado por paletes de embalagem retorn\xE1vel.",
      processId: 7,
      origin: "publico",
      severity: "baixa",
      openedAgo: 130,
      dueIn: -100,
      openedById: null,
      anonymous: true,
      location: "Expedi\xE7\xE3o \u2014 corredor de sa\xEDda",
      evidence: "Foto anexada ao reporte p\xFAblico, com o extintor atr\xE1s dos paletes.",
      whys: [
        "O acesso ao extintor estava bloqueado.",
        "A embalagem retorn\xE1vel ficou parada no corredor por falta de espa\xE7o no dep\xF3sito.",
        "O dep\xF3sito de embalagem n\xE3o comporta o volume atual de retorn\xE1veis."
      ],
      cause: "meio-ambiente",
      actions: [
        ["contencao", "Liberar o acesso ao extintor no mesmo dia e demarcar a \xE1rea de circula\xE7\xE3o.", 24, -128, 129, "Foto do corredor liberado e demarca\xE7\xE3o pintada."],
        ["corretiva", "Definir \xE1rea externa coberta para a embalagem retorn\xE1vel.", 24, -110, 112, "\xC1rea definida no leiaute e em uso desde ent\xE3o."]
      ],
      eff: [60, true, "Inspe\xE7\xE3o de seguran\xE7a mensal n\xE3o encontrou nova obstru\xE7\xE3o em tr\xEAs verifica\xE7\xF5es seguidas."],
      auditId: null
    },
    {
      id: 34,
      title: "Lote entregue sem o relat\xF3rio dimensional exigido pelo cliente",
      description: "O cliente Metalex exige relat\xF3rio dimensional por lote; a remessa 4331 saiu sem o documento anexado.",
      processId: 5,
      origin: "cliente",
      severity: "media",
      openedAgo: 118,
      dueIn: -88,
      openedById: 2,
      anonymous: false,
      location: "Inspe\xE7\xE3o final \u2014 remessa 4331",
      evidence: "E-mail do cliente cobrando o relat\xF3rio e romaneio sem anexo.",
      whys: [
        "A remessa saiu sem o relat\xF3rio dimensional.",
        "O requisito do cliente n\xE3o estava na instru\xE7\xE3o de inspe\xE7\xE3o do item.",
        "O requisito ficou registrado apenas no contrato comercial."
      ],
      cause: "metodo",
      actions: [
        ["corretiva", "Enviar o relat\xF3rio do lote 4331 e incluir o requisito na instru\xE7\xE3o de inspe\xE7\xE3o do item.", 7, -112, 114, "Relat\xF3rio enviado e IT-03 atualizada com o requisito do cliente."],
        ["preventiva", "Transferir os requisitos espec\xEDficos de cliente do contrato para o plano de controle.", 8, -95, 92, "Plano de controle das tr\xEAs fam\xEDlias do cliente atualizado."]
      ],
      eff: [55, true, "As 11 remessas seguintes do cliente sa\xEDram com o relat\xF3rio anexado ao romaneio."],
      auditId: null
    },
    {
      id: 35,
      title: "Falta de registro do treinamento de integra\xE7\xE3o de novos operadores",
      description: "Tr\xEAs operadores admitidos no trimestre n\xE3o tinham registro do treinamento de integra\xE7\xE3o no sistema da qualidade.",
      processId: 8,
      origin: "processo",
      severity: "baixa",
      openedAgo: 190,
      dueIn: -160,
      openedById: 4,
      anonymous: false,
      location: "Pessoas e compet\xEAncia \u2014 admiss\xF5es do trimestre",
      evidence: "Pasta dos tr\xEAs colaboradores sem a lista de presen\xE7a da integra\xE7\xE3o.",
      whys: [
        "Tr\xEAs admiss\xF5es ficaram sem registro de integra\xE7\xE3o.",
        "A integra\xE7\xE3o foi feita, mas a lista ficou com o supervisor da \xE1rea.",
        "N\xE3o havia prazo para devolver a lista de presen\xE7a \xE0 qualidade."
      ],
      cause: "metodo",
      actions: [
        ["corretiva", "Recuperar as tr\xEAs listas de presen\xE7a e arquivar nas pastas dos colaboradores.", 4, -180, 182, "Listas assinadas e digitalizadas."],
        ["preventiva", "Definir prazo de 5 dias para a devolu\xE7\xE3o da lista de presen\xE7a \xE0 qualidade.", 4, -165, 162, "PQ-11 revisada com o prazo definido."]
      ],
      eff: [140, true, "As seis admiss\xF5es seguintes tiveram a integra\xE7\xE3o registrada dentro do prazo."],
      auditId: null
    }
  ];
  function padWhys(list) {
    const out = list.slice(0, 5);
    while (out.length < 5) out.push("");
    return out;
  }
  var actionId = 0;
  var NC_LIST = NC_SEEDS.map((n) => ({
    id: n.id,
    code: "NC-" + CURRENT_YEAR + "-" + String(n.id).padStart(3, "0"),
    title: n.title,
    description: n.description,
    processId: n.processId,
    origin: n.origin,
    severity: n.severity,
    status: "aberta",
    openedAt: daysAgo(n.openedAgo),
    dueAt: daysAhead(n.dueIn),
    openedById: n.openedById,
    anonymous: n.anonymous,
    location: n.location,
    evidence: n.evidence,
    whys: padWhys(n.whys),
    causeCategory: n.cause,
    actions: n.actions.map(([kind, what, ownerId, dueIn, doneAgo, evidence]) => ({
      id: ++actionId,
      kind,
      what,
      ownerId,
      dueAt: daysAhead(dueIn),
      doneAt: doneAgo === null ? null : daysAgo(doneAgo),
      evidence
    })),
    effectiveness: n.eff === null ? null : { checkedAt: daysAgo(n.eff[0]), ok: n.eff[1], note: n.eff[2] },
    auditId: n.auditId
  }));
  var NCS = NC_LIST.map((nc) => ({ ...nc, status: Query.deriveNcStatus(nc) }));
  return __toCommonJS(mock_tmp_exports);
})();

window.Data = Data;
