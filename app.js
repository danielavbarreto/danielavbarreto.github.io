/* Tudo o que se vê no site é gerado a partir de dados.js.
   As candidaturas fecham sozinhas: depois da data "fecha" saem dos prazos
   e de "Fecham em breve"; no catálogo só ficam se tiverem "recorrente".
   Idiomas: português (pt) e inglês britânico (en). Os textos fixos em inglês
   estão em UI_EN; os textos das oportunidades em inglês estão em EN_DADOS (dados.js). */
(function () {
  const AGORA = new Date();
  const DIA = 86400000;

  /* ---------- Idioma ---------- */
  let LANG = "pt";
  try {
    const q = new URLSearchParams(location.search).get("lang");
    LANG = q === "en" || q === "pt" ? q : (localStorage.getItem("lang") || "pt");
  } catch (e) { /* sem armazenamento: fica em português */ }
  if (LANG !== "en") LANG = "pt";

  const T = {
    pt: {
      tipos: { bolsa: "Bolsas de estudo", estagio: "Estágios", mobilidade: "Mobilidade", voluntariado: "Voluntariado", emprego: "Emprego na UE", evento: "Eventos e programas", curso: "Cursos gratuitos" },
      tipoSing: { bolsa: "Bolsa", estagio: "Estágio", mobilidade: "Mobilidade", voluntariado: "Voluntariado", emprego: "Emprego na UE", evento: "Evento / programa", curso: "Curso gratuito" },
      todas: "Todas", indisp: "Temporariamente indisponível", sempre: "Sempre aberto", encerrado: "Encerrado", previsto: "Previsto: ", abreA: "Abre a ",
      fechaHoje: "Fecha hoje", fechaAmanha: "Fecha amanhã", hoje: "Hoje", amanha: "Amanhã", horaPt: " (hora de Portugal)", fechaEm: (d) => `Fecha em ${d} dias`, abertoAte: "Aberto até ", verDatas: "Ver datas",
      nadaBreve: "Nada a fechar nos próximos 30 dias. Espreita os prazos mais abaixo.", hojeAmanha: "Hoje", dias: (d) => d + " dias", ate: "Até ",
      contagem: (n) => n === 1 ? "1 oportunidade" : `${n} oportunidades`,
      artigo: "Lê o meu artigo sobre este tema ↗", avisoFonte: "Aviso oficial da Comissão Europeia ↗", paraQuem: "Para quem", apoio: "O que recebes", duracao: "Duração", quando: "Quando", passos: "Como funciona", gestao: "Quem gere em Portugal", oficial: "Página oficial ↗",
      todasDe: (n) => `Ver todas (${n}) →`, todosDe: (n) => `Ver todos (${n}) →`,
      semRes: "Não há oportunidades com esta combinação de filtros.", verTodas: "Ver todas as oportunidades",
      calPrev: "Previsto", calAbre: "Abre", calUltimo: "Último dia", calMes: "Durante o mês", badge: "previsto",
      realidade: "Realidade", mito: "Mito", certo: "Certo! ", errado: "Não exatamente. ",
      locale: "pt-PT"
    },
    en: {
      tipos: { bolsa: "Scholarships", estagio: "Traineeships", mobilidade: "Mobility", voluntariado: "Volunteering", emprego: "EU jobs", evento: "Events and programmes", curso: "Free courses" },
      tipoSing: { bolsa: "Scholarship", estagio: "Traineeship", mobilidade: "Mobility", voluntariado: "Volunteering", emprego: "EU job", evento: "Event / programme", curso: "Free course" },
      todas: "All", indisp: "Temporarily unavailable", sempre: "Always open", encerrado: "Closed", previsto: "Expected: ", abreA: "Opens on ",
      fechaHoje: "Closes today", fechaAmanha: "Closes tomorrow", hoje: "Today", amanha: "Tomorrow", horaPt: " (Portugal time)", fechaEm: (d) => `Closes in ${d} days`, abertoAte: "Open until ", verDatas: "See dates",
      nadaBreve: "Nothing closes in the next 30 days. Have a look at the deadlines further down.", hojeAmanha: "Today", dias: (d) => d + " days", ate: "Until ",
      contagem: (n) => n === 1 ? "1 opportunity" : `${n} opportunities`,
      artigo: "Read my article on this topic ↗", avisoFonte: "Official European Commission notice ↗", paraQuem: "Who it is for", apoio: "What you get", duracao: "Duration", quando: "When", passos: "How it works", gestao: "Who runs it in Portugal", oficial: "Official page ↗",
      todasDe: (n) => `See all (${n}) →`, todosDe: (n) => `See all (${n}) →`,
      semRes: "There are no opportunities matching these filters.", verTodas: "See all opportunities",
      calPrev: "Expected", calAbre: "Opens", calUltimo: "Last day", calMes: "During the month", badge: "expected",
      realidade: "Reality", mito: "Myth", certo: "Correct! ", errado: "Not quite. ",
      locale: "en-GB"
    }
  };

  const UI_EN = {
    "saltar": "Skip to content",
    "nav.inicio": "Home", "nav.oport": "Opportunities", "nav.prazos": "Deadlines", "nav.carr": "EU careers", "nav.sobre": "About me", "nav.guias": "Guides", "voltar": "← Back to home", "atalhos.h": "What are you looking for?", "atalhos.ver": "See →", "atalhos.guias": "Practical guides, checked against official sources.", "atalhos.carr": "EPSO competitions, contract staff and how to prepare.",
    "guias.p": "Practical guides, with information checked against official sources.", "guias.1.t": "Before you accept an internship in Portugal", "guias.1.d": "What the contract must include, the minimum you must be paid and which insurance is mandatory.", "rod.foto": "Home page photos:", "rod.fotos2": "Opportunity photos: Unsplash", "guias.7.t": "Student discounts", "guias.7.d": "Free or cheaper trains, Erasmus flights, software and music.", "guias.5.t": "Public sector internships",  "perfil.ad.t": "Administrators", "perfil.ad.d": "Analysis, policy, legal matters and management", "perfil.ad5": "you have finished your degree, no experience needed", "perfil.ad7": "requires professional experience", "perfil.ast.t": "Assistants", "perfil.ast.d": "Administrative and technical support", "perfil.ast3": "secondary education and professional experience", "perfil.nota": "The number is the entry grade. The exact requirements are always in each notice of competition.", "porta.1.t": "days a year", "porta.1.d": "Registration as contract staff (CAST) is always open.", "porta.2.t": "years", "porta.2.d": "How long your CAST test result is valid if you pass.", "porta.3.t": "months", "porta.3.d": "If you do not pass, how long you wait before you can be invited again.", "tarefa.1": "Download a full notice of competition, even if you do not plan to apply.", "tarefa.2": "Read it with a highlighter: the profile, the requirements and the tests are all there.", "tarefa.3": "Try the sample tests EPSO publishes on its website.",  "linha.1.a": "AD are administrators: they work on analysis, policy drafting, legal matters and management. AST are assistants: they provide administrative and technical support.", "linha.1.b": "The number is the entry grade. AD 5 is for recent graduates and requires no professional experience. AD 7 requires experience, and how many years depends on each competition. You can reach AST 3 with secondary education plus professional experience. The exact requirements are always in each notice of competition.", "linha.2.a": "Registration as contract staff (CAST Permanent) is open all year. You create your EPSO account and the institutions search the database for profiles. If you are shortlisted, you take reasoning tests: if you pass, the result is valid for 10 years; if not, you can be invited again after 4 months.", "linha.2.b": "And there are traineeships: since 2026 the European Commission’s Blue Book has also been open to vocational education and training graduates.", "saber.cite": "Daniela Barreto, EU Careers Student Ambassador at the Universidade da Madeira", "saber.h": "What you need to know before you start", "saber.1.t": "AD and AST: what they mean", "saber.1.p": "AD are administrators: they work on analysis, policy drafting, legal matters and management. AST are assistants: they provide administrative and technical support. The number is the entry grade. AD 5 is the grade for recent graduates and requires no professional experience. AD 7 requires experience, and how many years depends on each competition. You can reach AST 3 with secondary education plus professional experience. The exact requirements are always in each notice of competition.", "saber.2.t": "Other ways in", "saber.2.p": "Registration as contract staff (CAST Permanent) is open all year. You create your EPSO account and the institutions search the database for profiles. If you are shortlisted, you take reasoning tests: if you pass, the result is valid for 10 years; if not, you can be invited again after 4 months. And there are traineeships: since 2026 the European Commission’s Blue Book has also been open to vocational education and training graduates.", "saber.3.t": "What you can do this week", "saber.3.p": "Download a full notice of competition, even if you do not plan to apply, and read it with a highlighter: the profile, the requirements and the tests are all there. Then try the sample tests EPSO publishes on its website.", "saber.frase": "“Brussels is not a place you reach by luck, but through information. And that information is within anyone’s reach, including from Madeira.”", "carr.h": "EU careers and EPSO competitions", "percurso.h": "How an EPSO competition works", "percurso.1.t": "Publication", "percurso.1.d": "EPSO publishes the notice of competition, with the profile, the requirements and the tests.", "percurso.2.t": "Application", "percurso.2.d": "You create your EPSO account and apply before the deadline.", "percurso.3.t": "Tests", "percurso.3.d": "You take the tests set out in the notice, such as the multiple-choice reasoning tests.", "percurso.4.t": "Reserve list", "percurso.4.d": "If you pass every stage, you are placed on a list of successful candidates.", "percurso.5.t": "Recruitment", "percurso.5.d": "The institutions check the list, invite candidates to interview and make job offers.", "percurso.nota": "<strong>Note:</strong> being on a reserve list does not guarantee a job. It is the way in: the institutions then decide whom to recruit.", "percurso.fonte": "Source: EU Careers", "carr.foto": "European Parliament, Brussels. EPSO selects staff for this and other EU institutions.", "guias.6.t": "Internships in international organisations", "guias.6.d": "United Nations, NATO, INTERPOL, IMF, World Bank and others: which pay and how to apply.", "guias.5.d": "Programmes in Madeira, the Portuguese State and the EU agencies in Lisbon.", "guias.4.t": "Useful contacts", "guias.4.d": "Organisations in Portugal offering scholarships, internships and research funding.", "guias.3.t": "How to prepare your internship application", "guias.3.d": "CV, motivation letter and interview.", "guias.2.t": "What types of internship are there?", "guias.2.d": "Curricular, professional, IEFP, public administration, professional bodies and abroad.",
    "hero.sobre": "A guide for students in Madeira and Portugal",
    "hero.h1": "Scholarships, traineeships and opportunities to build an international career",
    "hero.lead": "I bring together scholarships, traineeships, volunteering and careers in the EU and the UN in one place, always with a link to the official source.",
    "hero.b1": "See opportunities", "hero.b2": "See deadlines", "hero.atual": "Updated on", "hero.vertodos": "See all deadlines →",
    "breve.h": "Closing soon",
    "comecar.h": "Where to start?",
    "comecar.p": "Choose your profile and see the opportunities that make sense for you right now.",
    "perfil.1": "<strong>I am still studying</strong><span>Erasmus+, DiscoverEU, volunteering, events</span>",
    "perfil.2": "<strong>I am in my final year</strong><span>Traineeships at agencies, Erasmus Mundus, master's scholarships</span>",
    "perfil.3": "<strong>I already have a degree</strong><span>Blue Book, Schuman, Council, INOV Contacto</span>",
    "perfil.4": "<strong>I have a master's degree</strong><span>JPD, EPSO competitions, PhD</span>",
    "perfil.5": "<strong>I want to work now</strong><span>Contract staff and temporary jobs in the EU</span>",
    "oport.h": "Opportunities",
    "oport.p": "Filter by type, level and destination. Each card takes you to the official page, where you should always check the conditions.",
    "f.nivel": "Level", "f.destino": "Destination", "f.todos": "All", "f.abertas": "Open now only",
    "n.secundario": "Secondary school / aged 18", "n.licenciatura": "Studying (bachelor's)", "n.finalista": "Final year",
    "n.licenciado": "Graduate", "n.mestrado": "Master's", "n.doutoramento": "PhD",
    "d.ue": "European Union", "d.franca": "France", "d.eua": "United States", "d.mundo": "Worldwide",
    "prazos.h": "Deadlines",
    "prazos.p": "All the dates, month by month. Applications that have closed disappear from this list automatically. Dates marked as <em>expected</em> are not yet official.",
    "prazos.sempre": "Always open",
    "carr.epso.h": "What is EPSO?",
    "carr.epso.p": "The European Personnel Selection Office (EPSO) runs selection for the EU institutions: competitions for permanent posts (AD and AST officials) and selection procedures for contract staff. There is no perfect profile: there are posts for people from law, languages, communication, economics or IT.",
    "carr.prep.h": "How to prepare",
    "carr.l1": "EPSO tutorial videos", "carr.l2": "Sample tests", "carr.l3": "Epsy, EPSO's AI assistant", "carr.l4": "Frequently asked questions",
    "carr.prev.h": "Upcoming EPSO competitions", "carr.prev.p": "Indicative dates published by EPSO.", "carr.prev.b": "See them all on the EPSO website",
    "quiz.h": "Myth or reality?",
    "carr.cast": "<strong>Contract staff (CAST Permanent):</strong> registration is always open.",
    "lemais.h": "Read more", "lemais.p": "My articles in The EU Briefing, my newsletter on LinkedIn.", "lemais.b": "Subscribe to The EU Briefing",
    "f.texto": "Search", "news.p": "My LinkedIn newsletter on EU careers and digital policy.",
    "fim.h": "Shall we talk?", "fim.c": "Write to me", "fim.cp": "Do you have a question, or know of an opportunity that is missing here? Message me on LinkedIn.",
    "idx.b": "Scholarships", "idx.e": "Traineeships", "idx.c": "Courses", "idx.m": "Mobility", "idx.ct": "Contact", "idx.aria": "On this page",
    "destaques.h": "Opportunities to explore",
    "destaques.p": "A selection to get you started. Open each one to see who it is for, what you get and the official page.",
    "destaques.g": "Practical guides", "destaques.gv": "See all (7) →",
    "sobre.nl": "Subscribe to my newsletter",
    "sobre.papel": "Daniela Barreto · EU Careers Student Ambassador · Universidade da Madeira · 2026/27 academic year",
    "sobre.p1": "I believe the opportunities are out there, but they do not always reach the people who need them most. That is why I created this guide.",
    "sobre.p2": "I am in the final year of my degree in Languages and Business Relations at Universidade da Madeira and an EU Careers Student Ambassador. I bring students closer to opportunities in the European institutions: competitions, traineeships and temporary contracts.",
    "sobre.p3": "I am an intern at the Portuguese Desk of UNRIC, the UN's regional information centre, and I write The EU Briefing newsletter. I speak Spanish, English, Portuguese and German.",
    "sobre.li": "Contact me on LinkedIn",
    "sobre.alt": "Daniela Barreto smiling, sitting at a table",
    "emb.h": "Would you like to be an EU Careers Ambassador?",
    "emb.p": "According to <a class=\"link-claro\" href=\"https://selection.eu-careers.europa.eu/en/eu-careers/eu_careers_student_ambassadors\" target=\"_blank\" rel=\"noopener\">EPSO's official page</a>, selection for the 2027/28 academic year starts in February or March 2027.",
    "emb.l1": "Participating universities", "emb.l2": "Contact EPSO",
    "rod.1": "<strong>Daniela Barreto</strong> · An independent guide to scholarships, traineeships and international opportunities.",
    "rod.2": "An independent page: this is not an official website of EPSO, the European Union, the United Nations (including UNRIC) or Universidade da Madeira. Always check dates and conditions on the official pages.",
    "rod.fonte": "Source:",
    "rod.priv": "Privacy",
    "priv.t": "Privacy",
    "priv.p1": "<strong>Data controller:</strong> Daniela Barreto. Contact: <a href=\"https://www.linkedin.com/in/danielavbarreto/\" target=\"_blank\" rel=\"noopener\">LinkedIn</a>.",
    "priv.p2": "This site has no forms, uses no cookies and does not ask for your personal data. To see how many people visit it, I use <a href=\"https://www.goatcounter.com/privacy\" target=\"_blank\" rel=\"noopener\">GoatCounter</a>, which keeps only aggregate totals: pages viewed, country, browser, operating system, screen size and referring page. GoatCounter does not store your IP address: it keeps it in memory for up to 8 hours only, so the same visit is not counted twice. The data is stored on servers in Finland and Germany.",
    "priv.p3": "The site is hosted on GitHub Pages (GitHub, Inc.), which logs visitors' IP addresses for security purposes and may process this data in the United States, under the <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener\">GitHub privacy statement</a>. The fonts are hosted on this site. Your language choice (PT or EN) is stored only in your browser. The photos of the opportunities and the discounts guide are loaded from Unsplash (Unsplash Inc.), which receives your IP address in order to display them (<a href=\"https://unsplash.com/privacy\" target=\"_blank\" rel=\"noopener\">Unsplash privacy policy</a>).",
    "priv.p4": "<strong>Legal basis:</strong> legitimate interest in keeping the site secure and knowing whether it is useful (Article 6(1)(f) GDPR). You have the right to request access to, rectification or erasure of your data and to object to its processing. You can lodge a complaint with the Portuguese data protection authority, the <a href=\"https://www.cnpd.pt/\" target=\"_blank\" rel=\"noopener\">Comissão Nacional de Proteção de Dados (CNPD)</a>. Updated 28/12/2026.",
    "rod.atual": "Last updated:"
  };
  const META = {
    pt: { title: document.title, desc: (document.querySelector('meta[name="description"]') || {}).content },
    en: { title: "Daniela Barreto: scholarships, traineeships and international opportunities",
          desc: "An independent guide to scholarships, traineeships, volunteering, mobility and international careers for students in Portugal, by Daniela Barreto." }
  };

  const t = () => T[LANG];
  const fmt = (opts) => new Intl.DateTimeFormat(t().locale, opts);
  const fmtDia = (d) => fmt({ day: "numeric", month: "short", year: "numeric" }).format(d);
  const fmtDiaCurto = (d) => fmt({ day: "numeric", month: "short" }).format(d);
  const fmtMes = (d) => fmt({ month: "long", year: "numeric" }).format(d);
  const TZ = "Europe/Lisbon";
  const diaPt = (d) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(d);
  const diasAte = (d) => Math.round((Date.parse(diaPt(d)) - Date.parse(diaPt(AGORA))) / DIA);
  const temHora = (s) => s && s.length > 10 && !/T23:59/.test(s);
  const fmtFim = (o, f) => fmtDia(f) + (temHora(o.fecha) ? ", " + new Intl.DateTimeFormat(t().locale, { timeZone: TZ, hour: "2-digit", minute: "2-digit" }).format(f) + t().horaPt : "");
  const rotuloDias = (d) => d <= 0 ? t().hoje : d === 1 ? t().amanha : t().dias(d);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* Campo de uma oportunidade no idioma ativo (inglês com recurso ao português). */
  function c(o, campo) {
    if (LANG === "en" && typeof EN_DADOS !== "undefined" && EN_DADOS[o.id] && EN_DADOS[o.id][campo]) return EN_DADOS[o.id][campo];
    return o[campo];
  }

  function data(s, fim) {
    if (!s) return null;
    if (s.length === 10) s += fim ? "T23:59" : "T00:00";
    return new Date(s);
  }
  const soMes = (o) => o.indicativo && o.quando && !o.fecha;

  function estado(o) {
    const abre = data(o.abre), fecha = data(o.fecha, true), L = t();
    if (o.indisponivel) return { cls: "fechado", txt: L.indisp };
    if (o.sempreAberto) return { cls: "aberto", txt: L.sempre, aberto: true };
    if (fecha && fecha < AGORA) return { cls: "fechado", txt: L.encerrado, fechado: true };
    if (abre && abre > AGORA) {
      const quando = soMes(o) ? fmtMes(abre) : fmtDia(abre);
      return { cls: "futuro", txt: (o.indicativo ? L.previsto : L.abreA) + quando };
    }
    if (fecha) {
      const dias = Math.ceil((fecha - AGORA) / DIA);
      const dc = diasAte(fecha);
      if (dc <= 14) return { cls: "breve", txt: dc <= 0 ? L.fechaHoje : dc === 1 ? L.fechaAmanha : L.fechaEm(dc), aberto: true };
      return { cls: "aberto", txt: L.abertoAte + fmtDia(fecha), aberto: true };
    }
    return { cls: "futuro", txt: L.verDatas };
  }
  const visivel = (o) => !(estado(o).fechado && !o.recorrente);
  const esc = (s) => String(s || "").replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
  const ext = 'target="_blank" rel="noopener"';

  /* ---------- Fecham em breve ---------- */
  function emBreve() {
    const L = t(), lim = new Date(AGORA.getTime() + 30 * DIA);
    const itens = OPORTUNIDADES
      .map((o) => ({ o, f: data(o.fecha, true) }))
      .filter(({ o, f }) => f && f >= AGORA && f <= lim && !(data(o.abre) > AGORA))
      .sort((a, b) => a.f - b.f).slice(0, 4);
    const ul = document.getElementById("em-breve");
    if (!itens.length) { ul.innerHTML = `<li>${L.nadaBreve}</li>`; return; }
    ul.innerHTML = itens.map(({ o, f }) => {
      return `<li><span class="dias">${rotuloDias(diasAte(f))}</span><span><a href="${esc(o.link)}" ${ext}>${esc(c(o, "titulo"))}</a><br><small>${L.ate}${fmtFim(o, f)}</small></span></li>`;
    }).join("");
  }

  /* ---------- Catálogo ---------- */
  const filtro = { tipo: "", nivel: "", destino: "", abertas: false, texto: "" };

  const normal = (x) => String(x || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  function corresponde(o) {
    if (!filtro.texto) return true;
    const onde = normal([t().tipoSing[o.tipo], ...["titulo", "entidade", "paraQuem", "apoio", "duracao"].flatMap((k) => [o[k], c(o, k)])].join(" "));
    return normal(filtro.texto).split(/\s+/).filter(Boolean).every((p) => onde.includes(p));
  }
  function passa(o, tipo) {
    return (!tipo || o.tipo === tipo) &&
      (!filtro.nivel || o.nivel.includes(filtro.nivel) || o.nivel.includes("todos")) &&
      (!filtro.destino || o.destino === filtro.destino || (filtro.destino === "portugal" && o.emPortugal)) &&
      (!filtro.abertas || estado(o).aberto) && corresponde(o);
  }

  function chips() {
    const L = t(), box = document.getElementById("chips-tipo");
    const lista = [["", L.todas], ...Object.entries(L.tipos)];
    box.innerHTML = lista.map(([k, v]) => {
      const n = OPORTUNIDADES.filter(visivel).filter((o) => passa(o, k)).length;
      return `<button class="chip${n ? "" : " vazio"}" data-tipo="${k}" aria-pressed="${filtro.tipo === k}">${v} <span class="n">${n}</span></button>`;
    }).join("");
    box.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => { filtro.tipo = b.dataset.tipo; chips(); catalogo(); }));
  }

  function limpar() {
    filtro.tipo = ""; filtro.nivel = ""; filtro.destino = ""; filtro.abertas = false; filtro.texto = "";
    document.getElementById("f-texto").value = "";
    document.getElementById("f-nivel").value = "";
    document.getElementById("f-destino").value = "";
    document.getElementById("f-abertas").checked = false;
    chips(); catalogo();
  }

  function catalogo() {
    const L = t();
    const ordem = (o) => {
      const e = estado(o);
      if (e.cls === "breve") return 0;
      if (e.aberto && !o.sempreAberto) return 1;
      if (e.cls === "futuro") return 2;
      if (o.sempreAberto) return 3;
      return 4;
    };
    const itens = OPORTUNIDADES.filter(visivel).filter((o) => passa(o, filtro.tipo)).sort((a, b) => ordem(a) - ordem(b));

    document.getElementById("contagem").textContent = L.contagem(itens.length);
    document.getElementById("catalogo").innerHTML = itens.map((o) => {
      const e = estado(o);
      const quando = e.fechado ? c(o, "recorrente") : c(o, "quando");
      const foto = typeof FOTOS !== "undefined" && FOTOS[o.id];
      const urlFoto = (w) => `https://images.unsplash.com/photo-${foto}?auto=format&amp;fit=crop&amp;w=${w}&amp;h=${Math.round(w * 9 / 16)}&amp;q=70`;
      return `<article class="ficha" id="ficha-${o.id}" tabindex="-1">
        ${foto ? `<img class="foto-ficha" src="${urlFoto(480)}" srcset="${urlFoto(480)} 480w, ${urlFoto(800)} 800w" sizes="(max-width: 700px) 92vw, 360px" width="480" height="270" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">` : ""}
        <span class="tipo">${L.tipoSing[o.tipo]}</span>
        <h3>${esc(c(o, "titulo"))}</h3>
        <p class="entidade">${esc(c(o, "entidade"))}</p>
        <dl>
          <dt>${L.paraQuem}</dt><dd>${esc(c(o, "paraQuem"))}</dd>
          <dt>${L.apoio}</dt><dd>${esc(c(o, "apoio"))}</dd>
          <dt>${L.duracao}</dt><dd>${esc(c(o, "duracao"))}</dd>
          ${o.passos ? `<dt>${L.passos}</dt><dd><ol class="passos">${c(o, "passos").map((p) => `<li>${esc(p)}</li>`).join("")}</ol></dd>` : ""}
          ${o.gestao ? `<dt>${L.gestao}</dt><dd>${esc(c(o, "gestao"))}</dd>` : ""}
          ${quando ? `<dt>${L.quando}</dt><dd>${esc(quando)}</dd>` : ""}
        </dl>
        ${o.aviso ? `<p class="aviso">${esc(c(o, "aviso"))}${o.avisoLink ? ` <a href="${esc(o.avisoLink)}" ${ext}>${L.avisoFonte}</a>` : ""}</p>` : ""}
        ${o.artigo ? `<p class="artigo"><a href="${esc(o.artigo)}" ${ext}>${L.artigo}</a></p>` : ""}
        <div class="rodape-ficha">
          <span class="estado ${e.cls}">${e.txt}</span>
          <a class="oficial" href="${esc(o.link)}" ${ext}>${L.oficial}</a>
        </div>
      </article>`;
    }).join("") || `<div class="sem-resultados"><p>${L.semRes}</p><button type="button" class="btn btn-azul" id="limpar">${L.verTodas}</button></div>`;
    const bl = document.getElementById("limpar");
    if (bl) bl.addEventListener("click", limpar);
  }

  function ligarFiltros() {
    const n = document.getElementById("f-nivel"), d = document.getElementById("f-destino"), a = document.getElementById("f-abertas");
    const x = document.getElementById("f-texto");
    x.addEventListener("input", () => { filtro.texto = x.value.trim(); chips(); catalogo(); });
    n.addEventListener("change", () => { filtro.nivel = n.value; chips(); catalogo(); });
    d.addEventListener("change", () => { filtro.destino = d.value; chips(); catalogo(); });
    a.addEventListener("change", () => { filtro.abertas = a.checked; chips(); catalogo(); });
    document.querySelectorAll(".perfil").forEach((b) => b.addEventListener("click", () => {
      filtro.texto = ""; x.value = ""; filtro.nivel = b.dataset.nivel || ""; filtro.tipo = b.dataset.tipo || "";
      n.value = filtro.nivel; chips(); catalogo();
      document.getElementById("oportunidades").scrollIntoView();
    }));
  }

  /* ---------- Prazos (calendário único) ---------- */
  function prazos() {
    const L = t(), ev = [];
    OPORTUNIDADES.forEach((o) => {
      const abre = data(o.abre), fecha = data(o.fecha, true);
      if (abre && abre >= AGORA) ev.push({ d: abre, o, txt: L.calAbre, mes: soMes(o) });
      if (fecha && fecha >= AGORA) ev.push({ d: fecha, o, txt: L.calUltimo });
    });
    ev.sort((a, b) => a.d - b.d);
    const grupos = {};
    ev.forEach((e) => { const k = fmtMes(e.d); (grupos[k] = grupos[k] || []).push(e); });
    document.getElementById("calendario").innerHTML = Object.entries(grupos).map(([mes, lista]) => `
      <div class="mes"><h3>${cap(mes)}</h3><ul>${lista.map((e) => `
        <li><span class="data">${e.mes ? L.calMes : fmtDiaCurto(e.d)}</span>
        <span>${e.mes ? L.calPrev : e.txt}: <a href="${esc(e.o.link)}" ${ext}>${esc(c(e.o, "titulo"))}</a>${e.o.indicativo ? `<span class="previsto">${L.badge}</span>` : ""}</span></li>`).join("")}
      </ul></div>`).join("");

    document.getElementById("sempre").innerHTML = OPORTUNIDADES.filter((o) => o.sempreAberto && !o.indisponivel)
      .map((o) => `<li><a href="${esc(o.link)}" ${ext}>${esc(c(o, "titulo"))}</a></li>`).join("");
  }

  /* ---------- Carreiras na UE ---------- */
  function previstos() {
    document.getElementById("epso-previstos").innerHTML = EPSO_PREVISTOS
      .filter((p) => data(p.mes + "-28", true) >= AGORA)
      .map((p) => `<li><strong>${cap(fmtMes(data(p.mes + "-01")))}:</strong> ${esc(LANG === "en" && p.en ? p.en : p.texto)}</li>`).join("");
  }

  const QUIZ = {
    pt: [
      ["Só quem estudou Direito ou Relações Internacionais pode trabalhar na UE.", false, "Mito. Há concursos e seleções para línguas, comunicação, economia, finanças, informática, ciências e muito mais."],
      ["É preciso falar pelo menos duas línguas da UE.", true, "Realidade. A maioria das seleções pede pelo menos duas línguas oficiais da UE, com o nível exigido indicado em cada anúncio (muitas vezes C1 e B2)."],
      ["Os estágios nas instituições da UE não são pagos.", false, "Mito. Os estágios Blue Book, Schuman e do Conselho são remunerados (cerca de 1 538 € por mês no Blue Book)."],
      ["Para trabalhar na UE tens de viver em Bruxelas.", false, "Mito. Há instituições no Luxemburgo e em Estrasburgo e agências em toda a Europa, incluindo duas em Lisboa (EMSA e EUDA)."],
      ["Posso candidatar-me a agente contratual em qualquer altura do ano.", true, "Realidade. A seleção CAST permanente está sempre aberta."]
    ],
    en: [
      ["Only people who studied law or international relations can work for the EU.", false, "Myth. There are competitions and selection procedures for languages, communication, economics, finance, IT, science and much more."],
      ["You need to speak at least two EU languages.", true, "Reality. Most selection procedures ask for at least two official EU languages, with the required level set out in each notice (often C1 and B2)."],
      ["Traineeships at the EU institutions are unpaid.", false, "Myth. The Blue Book, Schuman and Council traineeships are paid (around €1,538 a month for the Blue Book)."],
      ["To work for the EU you have to live in Brussels.", false, "Myth. There are institutions in Luxembourg and Strasbourg and agencies all over Europe, including two in Lisbon (EMSA and EUDA)."],
      ["I can apply to become contract staff at any time of the year.", true, "Reality. The CAST Permanent selection is always open."]
    ]
  };
  function revelar() {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js-revela");
    const io = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) { const el = e.target; el.classList.add("visivel"); io.unobserve(el); setTimeout(() => el.classList.remove("revela", "visivel"), 600); }
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".bloco h2, .atalho, .guia-cartao, .carr-fig, .percurso, .linha-foto, .sobre-grelha, .sobre-emb, .le-mais").forEach((el) => { el.classList.add("revela"); io.observe(el); });
  }
  function quiz() {
    const L = t(), Q = QUIZ[LANG], box = document.getElementById("quiz");
    if (!box) return;
    box.innerHTML = Q.map((q, i) => `<div class="pergunta" data-i="${i}"><p>${esc(q[0])}</p>
      <button data-r="1">${L.realidade}</button><button data-r="0">${L.mito}</button><p class="resposta" hidden></p></div>`).join("");
    box.querySelectorAll(".pergunta").forEach((el) => el.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      const q = Q[el.dataset.i], certo = (b.dataset.r === "1") === q[1];
      const r = el.querySelector(".resposta"); r.hidden = false;
      r.textContent = (certo ? L.certo : L.errado) + q[2];
    })));
  }

  /* ---------- Menu móvel ---------- */
  function menu() {
    const btn = document.querySelector(".menu-btn"), nav = document.getElementById("menu");
    btn.addEventListener("click", () => { const a = nav.classList.toggle("aberto"); btn.setAttribute("aria-expanded", a); });
    nav.querySelectorAll("a").forEach((l) => l.addEventListener("click", () => { nav.classList.remove("aberto"); btn.setAttribute("aria-expanded", false); }));
  }

  /* ---------- Textos fixos ---------- */
  function textosFixos() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (el.dataset.pt === undefined) el.dataset.pt = el.innerHTML;
      const en = UI_EN[el.dataset.i18n];
      el.innerHTML = LANG === "en" && en ? en : el.dataset.pt;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      if (el.dataset.ptAlt === undefined) el.dataset.ptAlt = el.alt;
      const en = UI_EN[el.dataset.i18nAlt];
      el.alt = LANG === "en" && en ? en : el.dataset.ptAlt;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      if (el.dataset.ptAria === undefined) el.dataset.ptAria = el.getAttribute("aria-label");
      el.setAttribute("aria-label", LANG === "en" ? UI_EN[el.dataset.i18nAria] : el.dataset.ptAria);
    });
    document.querySelectorAll("[data-href-en]").forEach((el) => {
      if (el.dataset.hrefPt === undefined) el.dataset.hrefPt = el.getAttribute("href");
      el.setAttribute("href", LANG === "en" ? el.dataset.hrefEn : el.dataset.hrefPt);
    });
    document.documentElement.lang = LANG === "en" ? "en-GB" : "pt-PT";
    document.title = META[LANG].title;
    const md = document.querySelector('meta[name="description"]');
    if (md && META[LANG].desc) md.content = META[LANG].desc;
    document.querySelectorAll(".lang-op").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === LANG));
    document.getElementById("atualizado").textContent = fmtDia(data(ULTIMA_ATUALIZACAO));
    const at = document.getElementById("atualizado-topo"); if (at) at.textContent = fmtDia(data(ULTIMA_ATUALIZACAO));
  }

  /* ---------- Atalhos da página inicial ---------- */
  function atalhos() {
    const n = OPORTUNIDADES.filter(visivel).length;
    const lim = new Date(AGORA.getTime() + 30 * DIA);
    const b = OPORTUNIDADES.filter((o) => { const f = data(o.fecha, true); return f && f >= AGORA && f <= lim && !(data(o.abre) > AGORA); }).length;
    const a = document.getElementById("at-oport"), p = document.getElementById("at-prazos");
    if (a) a.textContent = LANG === "en" ? `${n} opportunities, each with a link to the official page.` : `${n} oportunidades, cada uma com ligação à página oficial.`;
    if (p) p.textContent = LANG === "en" ? (b === 1 ? "1 application closes in the next 30 days." : `${b} applications close in the next 30 days.`) : (b === 1 ? "1 candidatura fecha nos próximos 30 dias." : `${b} candidaturas fecham nos próximos 30 dias.`);
  }

  /* ---------- Destaques com fotografia na página inicial ---------- */
  const PREFERIDOS = { curso: ["elements-of-ai", "cambridge-ingles", "tv5monde-frances", "harvard-cursos-gratuitos"] };
  function destaques() {
    const box = document.getElementById("destaques-linhas");
    if (!box) return;
    const L = t();
    box.innerHTML = ["bolsa", "estagio", "curso", "mobilidade"].map((tipo) => {
      const todos = OPORTUNIDADES.filter(visivel).filter((o) => o.tipo === tipo);
      const pref = PREFERIDOS[tipo] || [];
      const peso = (o) => {
        const e = estado(o), i = pref.indexOf(o.id);
        if (o.indisponivel) return 9e15;
        if (i >= 0) return i;
        if (e.aberto && !o.sempreAberto) return data(o.fecha, true).getTime();
        return e.cls === "futuro" && o.abre ? 5e15 + data(o.abre).getTime() : 8e15;
      };
      const itens = todos.filter((o) => FOTOS[o.id]).sort((a, b) => peso(a) - peso(b)).slice(0, 4);
      if (!itens.length) return "";
      const ver = (tipo === "bolsa" || tipo === "mobilidade" ? L.todasDe : L.todosDe)(todos.length);
      return `<section class="destaque" aria-labelledby="d-${tipo}">
        <div class="destaque-topo"><h3 id="d-${tipo}">${L.tipos[tipo]}</h3><a href="#tipo-${tipo}" aria-label="${ver.replace(" →", "")}: ${L.tipos[tipo]}">${ver}</a></div>
        <div class="destaque-grelha">${itens.map((o) => {
          const u = (w) => `https://images.unsplash.com/photo-${FOTOS[o.id]}?auto=format&amp;fit=crop&amp;w=${w}&amp;h=${Math.round(w * 2 / 3)}&amp;q=70`;
          return `<a class="mini" href="#ficha-${o.id}"><img src="${u(400)}" srcset="${u(400)} 400w, ${u(720)} 720w" sizes="(max-width: 760px) 45vw, 290px" width="400" height="267" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()"><strong>${esc(c(o, "titulo"))}</strong><span>${estado(o).txt}</span></a>`;
        }).join("")}</div>
      </section>`;
    }).join("");
  }

  /* ---------- Vistas (uma secção de cada vez) ---------- */
  const VISTAS = ["oportunidades", "prazos", "guias", "carreiras", "privacidade"];
  function vista() {
    const h = decodeURIComponent(location.hash.slice(1));
    const ficha = /^ficha-(.+)$/.exec(h), porTipo = /^tipo-(.+)$/.exec(h);
    const v = ficha || porTipo ? "oportunidades" : VISTAS.includes(h) ? h : "inicio";
    if (ficha || porTipo) {
      filtro.tipo = porTipo && t().tipos[porTipo[1]] ? porTipo[1] : "";
      filtro.nivel = ""; filtro.destino = ""; filtro.abertas = false; filtro.texto = ""; document.getElementById("f-texto").value = "";
      document.getElementById("f-nivel").value = ""; document.getElementById("f-destino").value = ""; document.getElementById("f-abertas").checked = false;
      chips(); catalogo();
    }
    document.querySelectorAll("[data-vista]").forEach((el) => { el.hidden = el.dataset.vista !== v; });
    document.querySelectorAll("#menu a").forEach((l) => l.classList.toggle("ativo", l.getAttribute("href") === "#" + v));
    if (ficha || porTipo) {
      const el = document.getElementById(ficha ? h : "oportunidades") || document.getElementById("oportunidades");
      el.scrollIntoView(); if (ficha) el.focus({ preventScroll: true });
      return;
    }
    if (v === "inicio" && h && h !== "inicio") { const el = document.getElementById(h); if (el) { el.scrollIntoView(); return; } }
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", vista);

  /* ---------- Índice: marca onde estás na página inicial ---------- */
  function indice() {
    const nav = document.getElementById("indice"), topo = document.querySelector(".topo");
    if (!nav || !topo) return;
    const caixa = nav.querySelector(".indice-in"), links = [...nav.querySelectorAll("a")];
    let atual = null, marcado = false;
    const marca = () => {
      marcado = false;
      if (nav.hidden) return;
      const linha = topo.offsetHeight + nav.offsetHeight + 60;
      const fim = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let novo = null;
      links.forEach((l) => { const el = document.getElementById(l.hash.slice(1)); if (el && el.getBoundingClientRect().top <= linha) novo = l; });
      if (fim) novo = links[links.length - 1];
      if (novo === atual) return;
      atual = novo;
      links.forEach((l) => { if (l === novo) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current"); });
      if (novo) caixa.scrollTo({ left: novo.offsetLeft - (caixa.clientWidth - novo.offsetWidth) / 2 });
    };
    const pede = () => { if (!marcado) { marcado = true; requestAnimationFrame(marca); } };
    const mede = () => { document.documentElement.style.setProperty("--topo-h", topo.offsetHeight + "px"); pede(); };
    /* clicar outra vez no mesmo destino também desloca a página */
    links.forEach((l) => l.addEventListener("click", () => { if (location.hash === l.hash) vista(); }));
    window.addEventListener("scroll", pede, { passive: true });
    window.addEventListener("resize", mede);
    window.addEventListener("hashchange", pede);
    mede();
  }

  function desenhar() {
    textosFixos(); emBreve(); chips(); catalogo(); prazos(); previstos(); quiz(); atalhos(); destaques();
    revelar();
  }

  document.querySelectorAll(".lang-op").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.lang === LANG) return;
    LANG = b.dataset.lang;
    try { localStorage.setItem("lang", LANG); } catch (e) { /* ignorar */ }
    try {
      const u = new URL(location.href);
      if (LANG === "en") u.searchParams.set("lang", "en"); else u.searchParams.delete("lang");
      history.replaceState(null, "", u);
    } catch (e) { /* ignorar */ }
    desenhar();
  }));

  ligarFiltros(); menu(); desenhar(); vista(); indice();
})();
