/*
  FICHEIRO CENTRAL DE DADOS
  Cada oportunidade escreve-se UMA vez aqui. O catálogo, os prazos e
  "Fecham em breve" são gerados automaticamente a partir desta lista.

  Campos:
    id            identificador único (sem espaços)
    titulo        nome da oportunidade
    entidade      quem a organiza
    tipo          bolsa | estagio | mobilidade | voluntariado | emprego | evento | curso
    nivel         lista: secundario | licenciatura | finalista | licenciado | mestrado | doutoramento | todos
    destino       ue | portugal | eua | franca | mundo | online
    emPortugal    true se também há vagas ou uma fase em Portugal (aparece no filtro Portugal)
    paraQuem      requisitos principais (curto)
    apoio         financiamento / o que recebes
    duracao       duração
    abre          "AAAA-MM-DD" ou "AAAA-MM-DDTHH:MM" (opcional)
    fecha         idem (opcional). Depois desta data a oportunidade fecha sozinha.
    indicativo    true se a data ainda não é oficial
    sempreAberto  true para candidaturas contínuas
    recorrente    texto a mostrar quando fecha (ex.: "Volta habitualmente em maio")
                  Sem este campo, a oportunidade desaparece quando fecha.
    quando        texto livre quando não há data exata
    link          página OFICIAL
    revisto       data em que confirmaste a informação
    artigo        ligação para um artigo meu sobre o tema (opcional)
*/

const OPORTUNIDADES = [
  {
    id: "saa-estagio",
    titulo: "Estágio em assuntos públicos e comunicação na Sociedade de Autores Audiovisuais (SAA)",
    entidade: "Society of Audiovisual Authors (Bruxelas)",
    tipo: "estagio", nivel: ["mestrado"], destino: "ue",
    paraQuem: "Estudantes de mestrado em Ciência Política, Estudos Europeus, Media ou Comunicação, com acordo de estágio da universidade. Interesse por direitos de autor, IA e política da UE. Inglês escrito excelente.",
    apoio: "600 € por mês",
    duracao: "5 meses (1 de março a 30 de julho de 2027)",
    fecha: "2027-01-04",
    link: "https://www.saa-authors.eu/en/pages/874-internship-opportunity",
    revisto: "2026-12-15"
  },

  /* ---------- EMPREGO E CONCURSOS NA UE ---------- */
  {
    id: "tjue-juristas-ad7",
    titulo: "Juristas-linguistas (AD 7) no Tribunal de Justiça da UE",
    entidade: "EPSO · Tribunal de Justiça da UE (Luxemburgo)",
    tipo: "emprego", nivel: ["licenciado", "mestrado"], destino: "ue",
    paraQuem: "Licenciatura em Direito. Línguas-alvo: BG, DE, EL, ES, GA, MT, NL e RO (não inclui PT).",
    apoio: "Lugar permanente de funcionário da UE (grau AD 7).",
    duracao: "Carreira",
    fecha: "2026-11-25T12:00+01:00",
    link: "https://selection.eu-careers.europa.eu/en/apply-lawyer-linguists-competition-ad7",
    revisto: "2026-11-21"
  },
  {
    id: "epso-juristas-pt",
    titulo: "Juristas-linguistas de língua portuguesa (EPSO/AD/432/26)",
    entidade: "EPSO",
    tipo: "emprego", nivel: ["licenciado", "mestrado"], destino: "ue",
    paraQuem: "Curso de Direito concluído. Precisas de português ao nível C2 (nível de língua materna) e de pelo menos outras duas línguas oficiais da UE ao nível C1. Se a tua licenciatura em Direito tiver três anos, pedem também um ano de experiência jurídica. Há 25 lugares para o português.",
    apoio: "Lugar permanente de funcionário da UE (grau AD 7) no Parlamento Europeu, no Conselho ou na Comissão.",
    duracao: "Carreira",
    abre: "2026-12-09", fecha: "2027-01-20T12:00+01:00",
    link: "https://selection.eu-careers.europa.eu/en/apply-lawyer-linguists-legal-revisers-competitions-ad7",
    revisto: "2026-12-10"
  },
  {
    id: "epso-lawyers-1",
    titulo: "Juristas «Lawyers 1» (AD 7), 4 áreas do Direito",
    entidade: "EPSO",
    tipo: "emprego", nivel: ["licenciado", "mestrado"], destino: "ue",
    paraQuem: "Formação em Direito.",
    apoio: "Lugar permanente de funcionário da UE.",
    duracao: "Carreira",
    abre: "2027-03-01", indicativo: true, quando: "Previsto para março de 2027",
    link: "https://selection.eu-careers.europa.eu/en/upcoming-selection-procedures",
    revisto: "2026-12-15"
  },
  {
    id: "epso-lawyers-2",
    titulo: "Juristas «Lawyers 2» (AD 7), 4 áreas do Direito",
    entidade: "EPSO",
    tipo: "emprego", nivel: ["licenciado", "mestrado"], destino: "ue",
    paraQuem: "Formação em Direito.",
    apoio: "Lugar permanente de funcionário da UE.",
    duracao: "Carreira",
    abre: "2027-03-01", indicativo: true, quando: "Previsto para março de 2027",
    link: "https://selection.eu-careers.europa.eu/en/upcoming-selection-procedures",
    revisto: "2026-12-15"
  },
  {
    id: "cast", emPortugal: true,
    titulo: "Agentes contratuais (CAST permanente)",
    entidade: "EPSO · instituições e agências da UE",
    tipo: "emprego", nivel: ["finalista", "licenciado", "mestrado"], destino: "ue",
    paraQuem: "Perfis de administração, comunicação, finanças, direito, informática, tradução. O grupo de funções IV pede pelo menos 3 anos de estudos universitários concluídos.",
    apoio: "Contrato remunerado numa instituição ou agência da UE (incluindo Lisboa).",
    duracao: "Contratos temporários renováveis",
    sempreAberto: true,
    link: "https://selection.eu-careers.europa.eu/en/contract-staff-selection-procedures-always-open-registration",
    revisto: "2026-11-21"
  },
  {
    id: "temporarios-ue", emPortugal: true,
    titulo: "Empregos temporários e de agente contratual",
    entidade: "Instituições e agências da UE",
    tipo: "emprego", nivel: ["licenciado", "mestrado", "doutoramento"], destino: "ue",
    paraQuem: "Varia por anúncio. Há vagas em agências com sede em Lisboa (EMSA, EUDA).",
    apoio: "Contrato remunerado.",
    duracao: "Varia",
    sempreAberto: true,
    link: "https://eu-careers.europa.eu/jobs_en",
    revisto: "2026-11-21"
  },

  {
    id: "tjue-redes",
    titulo: "Criador/a de conteúdos para redes sociais no Tribunal de Justiça da UE",
    entidade: "Tribunal de Justiça da UE (Luxemburgo)",
    tipo: "emprego", nivel: ["licenciado", "mestrado"], destino: "ue",
    paraQuem: "Nacionalidade da UE, pelo menos 3 anos de ensino superior com diploma, domínio de uma língua da UE e conhecimento satisfatório de outra, com inglês ou francês excelente e bom conhecimento da outra. Valoriza-se formação em comunicação e experiência audiovisual.",
    apoio: "Contrato de agente contratual (grupo de funções IV)",
    duracao: "Consulta o anúncio",
    fecha: "2026-12-16T17:00+01:00",
    link: "https://eu-careers.europa.eu/jobs/social-media-content-creator_en",
    revisto: "2026-11-26"
  },
  {
    id: "euaa-imprensa",
    titulo: "Responsável de imprensa e comunicação na EUAA",
    entidade: "Agência da UE para o Asilo (Valeta, Malta)",
    tipo: "emprego", nivel: ["licenciado", "mestrado", "doutoramento"], destino: "ue",
    paraQuem: "Vaga de agente temporário de grau AD 5. Consulta no anúncio os requisitos de formação e de experiência.",
    apoio: "Contrato de agente temporário (AD 5)",
    duracao: "Consulta o anúncio",
    fecha: "2026-12-01T12:00+01:00",
    link: "https://eu-careers.europa.eu/jobs/press-and-communications-officer_en",
    revisto: "2026-11-26"
  },
  {
    id: "rtd-comunicacao",
    titulo: "Responsável de informação e comunicação na DG Investigação e Inovação",
    entidade: "Comissão Europeia, DG RTD (Bruxelas)",
    tipo: "emprego", nivel: ["licenciado", "mestrado", "doutoramento"], destino: "ue",
    paraQuem: "Perfil com experiência comprovada na organização de grandes eventos e em publicações. Inglês fluente; o francês é uma vantagem. A candidatura é feita por email, com CV e formulário num único PDF.",
    apoio: "Contrato de agente contratual (grupo de funções IV)",
    duracao: "Consulta o anúncio",
    fecha: "2026-11-30T12:00+01:00",
    link: "https://eu-careers.europa.eu/jobs/information-and-communication-officer_en",
    revisto: "2026-11-26"
  },
  {
    id: "ela-comunicacao",
    titulo: "Responsável sénior de comunicação na Autoridade Europeia do Trabalho",
    entidade: "Autoridade Europeia do Trabalho (Bratislava)",
    tipo: "emprego", nivel: ["licenciado", "mestrado", "doutoramento"], destino: "ue",
    paraQuem: "Pelo menos 9 anos de experiência profissional depois do curso. É uma vaga para perfis seniores, não para quem está a começar.",
    apoio: "Contrato de agente temporário (AD 8)",
    duracao: "Consulta o anúncio",
    fecha: "2026-11-27T12:00+01:00",
    link: "https://www.ela.europa.eu/en/call-applications-senior-communications-officer",
    revisto: "2026-11-26"
  },

  /* Vagas de dezembro de 2026 (confirmadas a 3 dez. 2026) */
  {
    id: "comp-case-handler",
    titulo: "Responsável por processos de concentrações na DG Concorrência (AD 5 a AD 7)",
    entidade: "Comissão Europeia, DG COMP (Bruxelas)",
    tipo: "emprego", nivel: ["licenciado",  "mestrado",  "doutoramento"], destino: "ue",
    paraQuem: "Vaga de agente temporário na unidade de concentrações (E.4), área de Direito. Consulta no anúncio os requisitos de formação e de experiência.",
    apoio: "Contrato de agente temporário (AD 5 a AD 7)",
    duracao: "Consulta o anúncio",
    fecha: "2026-12-07T12:00+01:00",
    link: "https://eu-careers.europa.eu/jobs/case-handler-officer-5_en",
    revisto: "2026-12-03"
  },
  {
    id: "enest-legal-officer",
    titulo: "Jurista para o alargamento na DG Vizinhança e Alargamento (AD 5 a AD 7)",
    entidade: "Comissão Europeia, DG ENEST (Bruxelas)",
    tipo: "emprego", nivel: ["licenciado",  "mestrado",  "doutoramento"], destino: "ue",
    paraQuem: "Vaga de agente temporário sobre questões jurídicas do alargamento. Consulta no anúncio os requisitos de formação e de experiência.",
    apoio: "Contrato de agente temporário (AD 5 a AD 7)",
    duracao: "Consulta o anúncio",
    fecha: "2026-12-09T12:00+01:00",
    link: "https://eu-careers.europa.eu/jobs/legal-officer-14_en",
    revisto: "2026-12-03"
  },
  {
    id: "estat-legal-assistant",
    titulo: "Assistente jurídico para contratos e subvenções no Eurostat (AST 1 a AST 3)",
    entidade: "Comissão Europeia, Eurostat (Luxemburgo)",
    tipo: "emprego", nivel: ["licenciado",  "mestrado"], destino: "ue",
    paraQuem: "Vaga de agente temporário de assistente (AST 1 a AST 3), um dos graus de entrada na carreira. Consulta no anúncio os requisitos de formação e de experiência.",
    apoio: "Contrato de agente temporário (AST 1 a AST 3)",
    duracao: "Consulta o anúncio",
    fecha: "2026-12-11T12:00+01:00",
    link: "https://eu-careers.europa.eu/jobs/legal-assistant-procurement-and-grant-procedures-and-support-legal-advice_en",
    revisto: "2026-12-03"
  },
  {
    id: "cedefop-campanhas",
    titulo: "Especialista em campanhas e comunicação no Cedefop (AD 5)",
    entidade: "Cedefop (Salónica, Grécia)",
    tipo: "emprego", nivel: ["licenciado",  "mestrado",  "doutoramento"], destino: "ue",
    paraQuem: "Vaga de agente temporário de grau AD 5 na comunicação. Consulta no anúncio os requisitos de formação e de experiência.",
    apoio: "Contrato de agente temporário (AD 5)",
    duracao: "Consulta o anúncio",
    fecha: "2026-12-22T13:00+02:00",
    link: "https://www.cedefop.europa.eu/en/about-cedefop/job-opportunities/vacancies/campaign-communication-expert",
    revisto: "2026-12-03"
  },
  {
    id: "milltown-policy-analyst",
    titulo: "Analista de políticas da UE na Milltown Partners",
    entidade: "Milltown Partners, consultora de assuntos públicos (Bruxelas)",
    tipo: "emprego", nivel: ["licenciado",  "mestrado"], destino: "ue",
    paraQuem: "Primeiro emprego para quem já tem pelo menos 6 meses de experiência numa consultora. Conhecimento das políticas digitais da UE e inglês fluente.",
    apoio: "42 000 a 48 000 € brutos por ano, mais vales de refeição e seguro de saúde",
    duracao: "Contrato a tempo inteiro, presencial",
    sempreAberto: true,
    link: "https://jobs.lever.co/milltownpartners/a71d1b51-030f-44bd-8f9f-fe5b9384c5f0",
    revisto: "2026-12-03"
  },

  /* ---------- ESTÁGIOS ---------- */
  {
    id: "tce-estagios",
    titulo: "Estágios em inteligência artificial no Tribunal de Contas Europeu",
    entidade: "Tribunal de Contas Europeu (Luxemburgo)",
    tipo: "estagio", nivel: ["licenciado", "mestrado"], destino: "ue",
    paraQuem: "Nacionalidade de um país da UE e diploma de pelo menos três anos (ou doutoramento em curso) em inteligência artificial, informática, ciência de dados ou área próxima. Inglês C1. Não podes ter trabalhado antes numa instituição ou agência da UE, nem como estagiário.",
    apoio: "2 500 € por mês",
    duracao: "6 meses (sessões de 1 de abril e 1 de outubro)",
    quando: "A candidatura para a sessão de abril de 2027 fechou a 30 de novembro de 2026. As datas para a sessão de outubro de 2027 ainda não foram publicadas.",
    link: "https://www.eca.europa.eu/en/traineeships",
    revisto: "2026-12-15"
  },
  {
    id: "eurocities-estagio",
    titulo: "Estágio em políticas e defesa de causas na Eurocities",
    entidade: "Eurocities (Bruxelas)",
    tipo: "estagio", nivel: ["licenciatura", "finalista", "mestrado"], destino: "ue",
    paraQuem: "Estudantes de licenciatura ou mestrado inscritos durante todo o estágio, em ciência política, assuntos europeus, direito, economia, estudos urbanos ou área próxima. Inglês muito bom. Início em fevereiro de 2027.",
    apoio: "É obrigatório ter uma bolsa (por exemplo, Erasmus+) e um acordo com a tua universidade. A Eurocities reembolsa os transportes públicos na Bélgica.",
    duracao: "6 meses",
    fecha: "2026-11-26T17:00+01:00",
    link: "https://eurocities.eu/policy-and-advocacy-intern/",
    revisto: "2026-11-24"
  },
  {
    id: "esa-relacoes-externas",
    titulo: "Estágio no Departamento de Relações Externas da Agência Espacial Europeia (ESA)",
    entidade: "ESA (Paris)",
    tipo: "estagio", nivel: ["mestrado"], destino: "ue",
    paraQuem: "Estudantes de mestrado, de preferência no último ou penúltimo ano, inscritos durante todo o estágio. Inglês ou francês. Aberto a nacionais de Portugal e de outros Estados membros da ESA.",
    apoio: "Consulta as condições na página de estágios da ESA.",
    duracao: "3 a 6 meses, com início a partir de fevereiro de 2027",
    fecha: "2026-11-30T23:59+01:00",
    link: "https://jobs.esa.int/job/Paris-Intern-in-the-External-Relations-Department/1452875233/",
    revisto: "2026-11-24"
  },
  {
    id: "euaa-estagio",
    titulo: "Estágio na Agência da UE para o Asilo (EUAA)",
    entidade: "EUAA (Malta)",
    tipo: "estagio", nivel: ["finalista", "licenciado", "mestrado"], destino: "ue",
    paraQuem: "Primeiro ciclo do ensino superior concluído, ou pelo menos três anos de estudos concluídos antes do início do estágio. Início em março ou abril de 2027.",
    apoio: "1 500 € por mês",
    duracao: "Até 6 meses",
    fecha: "2026-12-01T12:00+01:00",
    link: "https://www.euaa.europa.eu/careers/traineeship",
    revisto: "2026-11-21"
  },
  {
    id: "conselho-estagios",
    titulo: "Estágios no Conselho da UE",
    entidade: "Secretariado-Geral do Conselho (Bruxelas)",
    tipo: "estagio", nivel: ["licenciado", "mestrado"], destino: "ue",
    paraQuem: "Cidadania da UE, licenciatura, inglês ou francês muito bom e outra língua da UE, sem estágio nem trabalho anterior de mais de seis semanas numa instituição da UE.",
    apoio: "Estágio remunerado, com subsídios.",
    duracao: "5 meses (set. 2027 a jan. 2028)",
    abre: "2027-02-08", quando: "Candidaturas a partir de 8 de fevereiro de 2027",
    link: "https://www.consilium.europa.eu/en/general-secretariat/careers/traineeships/",
    revisto: "2026-12-15"
  },
  {
    id: "tjue-estagios",
    titulo: "Estágios no Tribunal de Justiça da UE",
    entidade: "Tribunal de Justiça da UE (Luxemburgo)",
    tipo: "estagio", nivel: ["licenciado", "mestrado"], destino: "ue",
    paraQuem: "Nacionalidade de um país da UE e diploma universitário em qualquer área (nos gabinetes dos juízes, direito, ciência política, economia ou área próxima). Muito bom domínio de uma língua oficial da UE, bom de outra e bom francês ou inglês. Máximo de 6 semanas de experiência anterior numa instituição da UE.",
    apoio: "Cerca de 2 400 € por mês",
    duracao: "3 a 5 meses (sessões de 1 de março e 1 de outubro)",
    abre: "2027-02-01", indicativo: true, quando: "Candidaturas previstas de fevereiro a abril de 2027, para o estágio de outubro de 2027 a fevereiro de 2028",
    recorrente: "Duas candidaturas por ano: de fevereiro a abril e de julho a setembro",
    link: "https://curia.europa.eu/site/jcms/d2_5152/en/",
    revisto: "2026-11-26"
  },
  {
    id: "bce-estagios",
    titulo: "Estágios no Banco Central Europeu (BCE)",
    entidade: "Banco Central Europeu (Frankfurt)",
    tipo: "estagio", nivel: ["licenciado", "mestrado"], destino: "ue",
    paraQuem: "Estudantes (incluindo de doutoramento) ou recém-diplomados com pelo menos licenciatura, nacionalidade da UE, inglês fluente e outra língua da UE. Máximo de 12 meses de experiência profissional.",
    apoio: "1 170 € por mês, e o BCE paga o alojamento se vieres de mais de 50 km",
    duracao: "3 a 6 meses, prolongável até 12",
    quando: "Vagas publicadas ao longo do ano no portal de carreiras do BCE",
    link: "https://www.ecb.europa.eu/careers/what-we-offer/traineeship/html/index.en.html",
    revisto: "2026-11-26"
  },
  {
    id: "bei-estagios",
    titulo: "Estágios no Banco Europeu de Investimento (BEI)",
    entidade: "Banco Europeu de Investimento (Luxemburgo)",
    tipo: "estagio", nivel: ["finalista", "licenciado", "mestrado"], destino: "ue",
    paraQuem: "Estudantes finalistas e recém-diplomados com menos de um ano de experiência profissional, nacionalidade da UE e inglês e/ou francês.",
    apoio: "2 100 € por mês (ajustado fora do Luxemburgo), mais 500 € para a viagem se vives a mais de 50 km",
    duracao: "3 a 5 meses",
    quando: "Duas entradas por ano, em março e abril e em setembro e outubro; cada uma é anunciada cerca de 4 meses antes",
    link: "https://www.eib.org/en/about/careers/categories/traineeships/index",
    revisto: "2026-11-26"
  },
  {
    id: "cese-estagios",
    titulo: "Estágios no Comité Económico e Social Europeu (CESE)",
    entidade: "CESE (Bruxelas)",
    tipo: "estagio", nivel: ["finalista", "licenciado", "mestrado"], destino: "ue",
    paraQuem: "Diplomados do ensino superior. Há também estágios curtos de 1 a 3 meses para estudantes que precisam do estágio para concluir o curso.",
    apoio: "1 538,88 € por mês no estágio longo (valor em vigor até 15 de fevereiro de 2027)",
    duracao: "5 meses (início a 16 de fevereiro ou 16 de setembro)",
    quando: "Candidaturas de 3 de janeiro a 31 de março (estágio que começa em setembro) e de 1 de julho a 30 de setembro (estágio que começa em fevereiro)",
    link: "https://www.eesc.europa.eu/en/work-with-us/traineeships",
    revisto: "2026-12-15"
  },
  {
    id: "cdr-cicero",
    titulo: "Estágios Cicero no Comité das Regiões Europeu",
    entidade: "Comité das Regiões Europeu (Bruxelas)",
    tipo: "estagio", nivel: ["licenciado", "mestrado"], destino: "ue",
    paraQuem: "Licenciatura completa ou pelo menos 3 anos de ensino superior até ao fim do prazo, fluência numa língua da UE e inglês ou francês satisfatório. Máximo de 8 semanas de experiência anterior numa instituição da UE.",
    apoio: "Cerca de 1 538 € por mês",
    duracao: "5 meses (16 de setembro de 2027 a 15 de fevereiro de 2028)",
    abre: "2027-01-06", fecha: "2027-03-31T12:00+02:00",
    recorrente: "Duas candidaturas por ano: de 1 de julho a 1 de outubro (sessão da primavera) e de 6 de janeiro a 31 de março (sessão do outono)",
    link: "https://cor.europa.eu/en/about/work-us/traineeships",
    revisto: "2026-11-26"
  },
  {
    id: "provedor-estagios",
    titulo: "Estágios no Provedor de Justiça Europeu",
    entidade: "Provedor de Justiça Europeu (Estrasburgo ou Bruxelas)",
    tipo: "estagio", nivel: ["licenciado", "mestrado"], destino: "ue",
    paraQuem: "Nacionalidade de um país da UE (ou de um país candidato), curso superior de pelo menos três anos, domínio de uma língua oficial da UE e muito bom conhecimento de outra. O CV é enviado em inglês.",
    apoio: "Bolsa mensal de 25% do salário base de um funcionário AD 6, escalão 1",
    duracao: "12 meses, a partir de 1 de setembro",
    abre: "2027-02-01", indicativo: true, quando: "Anúncios previstos para fevereiro de 2027; em 2026, os prazos terminaram em março",
    recorrente: "Uma candidatura por ano, com anúncios normalmente em fevereiro",
    link: "https://www.ombudsman.europa.eu/trainee",
    revisto: "2026-11-26"
  },
  {
    id: "blue-book",
    titulo: "Estágio Blue Book (Comissão Europeia)",
    entidade: "Comissão Europeia, SEAE, SEPD e outros organismos da UE",
    tipo: "estagio", nivel: ["licenciado", "mestrado"], destino: "ue",
    paraQuem: "Licenciatura de pelo menos 3 anos concluída, com diploma na candidatura. Inglês, francês ou alemão em C1 e outra língua da UE em B2. Máximo de 6 semanas de experiência anterior na UE.",
    apoio: "Cerca de 1 538 € por mês (valor de 2026)",
    duracao: "5 meses (1 out. 2027 a 29 fev. 2028)",
    abre: "2027-02-15T10:00+01:00", fecha: "2027-03-12T10:00+01:00",
    recorrente: "Duas candidaturas por ano: de fevereiro a março e de julho a setembro",
    link: "https://traineeships.ec.europa.eu/",
    artigo: "https://www.linkedin.com/pulse/european-commissions-blue-book-how-access-traineeship-daniela-barreto-fioke/",
    revisto: "2026-11-22"
  },
  {
    id: "schuman",
    titulo: "Estágios Schuman no Parlamento Europeu",
    entidade: "Parlamento Europeu",
    tipo: "estagio", nivel: ["licenciado", "mestrado"], destino: "ue",
    paraQuem: "Mais de 18 anos, nacionalidade de um país da UE, diploma universitário completo e requisitos de línguas. Não ter trabalhado nem estagiado mais de dois meses numa instituição da UE.",
    apoio: "Subsídio mensal (varia com o local de colocação).",
    duracao: "5 meses",
    abre: "2027-05-01", fecha: "2027-05-31T23:59+02:00",
    recorrente: "Duas candidaturas por ano: em maio (estágio de outubro a fevereiro) e em outubro (estágio de março a julho)",
    link: "https://ep-stages.gestmax.eu/website/application-informations",
    revisto: "2026-11-22"
  },
  {
    id: "jpd",
    titulo: "Junior Professionals in Delegation (JPD)",
    entidade: "Serviço Europeu para a Ação Externa",
    tipo: "estagio", nivel: ["mestrado"], destino: "mundo",
    paraQuem: "Nacionais da UE com mestrado, inglês e/ou francês excelente. Candidatura através da autoridade nacional.",
    apoio: "2 500 € por mês, mais 1 700 € por mês para alojamento e contribuições para viagem e seguro",
    duracao: "12 meses, renováveis por mais 12",
    quando: "Convocatória a cada dois anos. A da ronda de 2026 a 2028 já fechou.",
    link: "https://www.eeas.europa.eu/eeas/call-expression-interest-junior-professionals-delegation-jpd-programme-2026-2028_en",
    revisto: "2026-11-22"
  },
  {
    id: "agencias-estagios", emPortugal: true,
    titulo: "Estágios em agências e organismos da UE (EBA, ECDC, EMA e outros)",
    entidade: "Agências e organismos da UE",
    tipo: "estagio", nivel: ["finalista", "licenciado", "mestrado"], destino: "ue",
    paraQuem: "Varia por agência.",
    apoio: "Geralmente remunerados.",
    duracao: "Varia: EMA 10 meses, EUDA até 11, EASA 12, Centro de Tradução 3 a 12 meses",
    sempreAberto: true,
    link: "https://eu-careers.europa.eu/en/job-opportunities/traineeships?institution=All",
    artigo: "https://www.linkedin.com/pulse/traineeships-eu-beyond-brussels-map-agencies-many-students-barreto-bpwyc/",
    revisto: "2026-11-21"
  },
  {
    id: "inov-contacto", emPortugal: true,
    titulo: "INOV Contacto: estágios internacionais pagos",
    entidade: "AICEP",
    tipo: "estagio", nivel: ["licenciado", "mestrado"], destino: "mundo",
    paraQuem: "Licenciatura ou mestrado integrado concluído, residência legal em Portugal, até 29 anos. Só se participa uma vez.",
    apoio: "Bolsa mensal de 2,76 × IAS e subsídio de refeição. Na fase no estrangeiro, também viagem, subsídio de alojamento e seguros.",
    duracao: "Varia por edição",
    quando: "As candidaturas da 29.ª edição fecharam a 16 de outubro de 2026. A próxima edição é anunciada no site oficial.",
    link: "https://portugalglobal.pt/pt/academia-aicep/inov-contacto/faq-estagiarios/",
    revisto: "2026-12-15"
  },
  {
    id: "onu-estagios",
    titulo: "Estágios nas Nações Unidas",
    entidade: "Secretariado da ONU e agências",
    tipo: "estagio", nivel: ["finalista", "licenciado", "mestrado"], destino: "mundo",
    paraQuem: "Estudantes ou recém-licenciados. Vagas publicadas ao longo do ano.",
    apoio: "No Secretariado da ONU, os estágios não são pagos; nas agências, varia.",
    duracao: "2 a 6 meses",
    sempreAberto: true,
    link: "https://careers.un.org/",
    revisto: "2026-11-22"
  },

  /* Estágios de dezembro de 2026 (confirmados a 3 dez. 2026) */
  {
    id: "verdes-ale-estagios",
    titulo: "Estágios no Grupo dos Verdes/ALE no Parlamento Europeu (março a julho de 2027)",
    entidade: "Grupo dos Verdes/ALE no Parlamento Europeu (Bruxelas)",
    tipo: "estagio", nivel: ["finalista",  "licenciado",  "mestrado"], destino: "ue",
    paraQuem: "Seis perfis, entre eles política digital e Big Tech, direito digital da UE, oceanos e pescas, comunicação digital e eventos. Não é preciso experiência profissional. Podes escolher até dois perfis e a candidatura é em inglês.",
    apoio: "1 890 € por mês, com seguro de saúde e de acidentes",
    duracao: "5 meses (1 de março a 31 de julho de 2027)",
    fecha: "2026-12-06T23:59+01:00",
    link: "https://www.greens-efa.eu/en/get-involved/work-with-us",
    revisto: "2026-12-03"
  },
  {
    id: "volt-envi-estagio",
    titulo: "Estágio em política de ambiente (comissão ENVI) com a delegação do Volt no Parlamento Europeu",
    entidade: "Volt Europa, delegação no Parlamento Europeu (Bruxelas)",
    tipo: "estagio", nivel: ["secundario",  "licenciatura",  "finalista",  "licenciado",  "mestrado"], destino: "ue",
    paraQuem: "Basta o ensino secundário; o curso superior é bem-vindo, mas não obrigatório. Inglês C1 e interesse por política europeia. Tens de morar em Bruxelas ou mudar-te para lá.",
    apoio: "1 856 € brutos por mês",
    duracao: "5 meses, a partir de meados de fevereiro de 2027",
    fecha: "2026-12-06T23:59+01:00",
    link: "https://volteuropa.org/ep-vacancy-envi",
    revisto: "2026-12-03"
  },
  {
    id: "volt-itre-estagio",
    titulo: "Estágio em política digital e indústria (comissão ITRE) com a delegação do Volt no Parlamento Europeu",
    entidade: "Volt Europa, delegação no Parlamento Europeu (Bruxelas)",
    tipo: "estagio", nivel: ["secundario",  "licenciatura",  "finalista",  "licenciado",  "mestrado"], destino: "ue",
    paraQuem: "Formação em Economia, Direito ou políticas europeias e alguma primeira experiência (por exemplo, numa consultora). Basta o ensino secundário. Inglês C1.",
    apoio: "1 856 € brutos por mês",
    duracao: "5 meses, a partir de meados de fevereiro de 2027",
    fecha: "2026-12-06T23:59+01:00",
    link: "https://volteuropa.org/ep-vacancy-itre",
    revisto: "2026-12-03"
  },
  {
    id: "asser-relacoes-externas",
    titulo: "Estágio em relações externas da UE no Instituto T.M.C. Asser",
    entidade: "T.M.C. Asser Institute (Haia, Países Baixos)",
    tipo: "estagio", nivel: ["licenciatura",  "finalista",  "licenciado",  "mestrado"], destino: "ue",
    paraQuem: "Estudantes de licenciatura ou mestrado, ou recém-licenciados há menos de um ano. Tens de poder viver e trabalhar nos Países Baixos (cidadãos da UE). Pedem uma amostra de escrita em inglês.",
    apoio: "456 € brutos por mês",
    duracao: "6 meses a tempo parcial (3 dias por semana), a partir de 1 de fevereiro de 2027",
    fecha: "2026-12-06T23:59+01:00",
    link: "https://www.asser.nl/jobs-internships/call-for-intern-eu-external-relations",
    revisto: "2026-12-03"
  },
  {
    id: "bce-governacao-informacao",
    titulo: "Estágio na Divisão de Governação da Informação do BCE",
    entidade: "Banco Central Europeu (Frankfurt)",
    tipo: "estagio", nivel: ["licenciado",  "mestrado"], destino: "ue",
    paraQuem: "Nacionalidade da UE. Licenciatura em Ciência da Informação, Informática, Arquivística, Biblioteconomia ou Gestão (ou pós-graduação numa destas áreas). Inglês C1 e outra língua da UE em B1.",
    apoio: "1 170 € por mês, mais subsídio de alojamento",
    duracao: "6 meses, prolongável até 12",
    fecha: "2026-12-07",
    link: "https://talent.ecb.europa.eu/careers/JobDetail/Traineeship-in-the-Information-Governance-Division/15315",
    revisto: "2026-12-03"
  },
  {
    id: "seae-berna",
    titulo: "Estágio remunerado na Delegação da UE na Suíça e no Listenstaine",
    entidade: "Serviço Europeu para a Ação Externa (Berna)",
    tipo: "estagio", nivel: ["licenciado",  "mestrado"], destino: "mundo",
    paraQuem: "Licenciatura, de preferência em Ciência Política, Economia ou Direito, e menos de um ano de experiência profissional. Alemão e inglês em nível muito bom e bom francês. Candidatura por email, com CV Europass.",
    apoio: "Bolsa mensal; viagem, visto, seguro e alojamento ficam a teu cargo",
    duracao: "Até 6 meses, a partir de abril de 2027",
    fecha: "2026-12-11",
    link: "https://www.eeas.europa.eu/delegations/switzerland/funded-traineeships-young-graduates-eu-delegation-switzerland-and-liechtenstein_und-0_en",
    revisto: "2026-12-03"
  },
  {
    id: "seae-genebra",
    titulo: "Estágios remunerados na Delegação da UE junto da ONU em Genebra",
    entidade: "Serviço Europeu para a Ação Externa (Genebra)",
    tipo: "estagio", nivel: ["mestrado"], destino: "mundo",
    paraQuem: "Mestrado em Relações Internacionais, Estudos Europeus ou área ligada à secção e menos de um ano de experiência profissional. Excelente inglês escrito; o francês é uma grande vantagem. Sete secções, de direitos humanos a saúde, comunicação e desarmamento.",
    apoio: "Bolsa mensal; viagem, visto, seguro e alojamento ficam a teu cargo",
    duracao: "4 a 6 meses, a partir de março ou abril de 2027",
    fecha: "2026-12-13",
    link: "https://www.eeas.europa.eu/delegations/un-geneva/funded-traineeships-young-graduates-eu-delegation-united-nations-and-other-international-0_en",
    revisto: "2026-12-03"
  },
  {
    id: "eba-regulacao-prudencial",
    titulo: "Estágio em regulação prudencial na Autoridade Bancária Europeia (EBA)",
    entidade: "Autoridade Bancária Europeia (Paris)",
    tipo: "estagio", nivel: ["licenciado",  "mestrado",  "doutoramento"], destino: "franca",
    paraQuem: "Nacionalidade da UE, da Islândia, do Listenstaine ou da Noruega. Licenciatura concluída há menos de 3 anos, de preferência em Economia, Econometria, Finanças ou Matemática. Inglês B2. Candidatura por email, com CV Europass.",
    apoio: "2 096,82 € por mês",
    duracao: "6 meses, prolongável até 18",
    fecha: "2026-12-15T12:00+01:00",
    link: "https://www.eba.europa.eu/about-us/careers/vacancies/call-expression-interest-trainees-prudential-regulation-and-supervisory-policy-department",
    revisto: "2026-12-03"
  },
  {
    id: "eed-comunicacao",
    titulo: "Estágio de um ano em comunicação no Fundo Europeu para a Democracia",
    entidade: "European Endowment for Democracy (Bruxelas)",
    tipo: "estagio", nivel: ["mestrado"], destino: "ue",
    paraQuem: "Pós-graduação ou mestrado em Comunicação, Relações Internacionais ou área próxima e 1 a 2 anos de experiência em comunicação. Inglês quase nativo. Nacionalidade da UE ou residência na UE.",
    apoio: "Cerca de 2 330 a 2 380 € brutos por mês (o anúncio refere os dois valores)",
    duracao: "12 meses, a partir de meados de fevereiro de 2027",
    fecha: "2026-12-15T23:59+01:00",
    link: "https://apply.workable.com/eed/j/3CE18E9FFA/",
    revisto: "2026-12-03"
  },
  {
    id: "strategic-perspectives-estagio",
    titulo: "Estágio em política industrial e de energia na Strategic Perspectives",
    entidade: "Strategic Perspectives, think tank (Paris)",
    tipo: "estagio", nivel: ["mestrado"], destino: "franca",
    paraQuem: "Estudantes de mestrado em Assuntos Europeus, Políticas Públicas, Energia, Economia ou áreas próximas, como estágio curricular. Inglês excelente. Tens de ter direito a trabalhar em França.",
    apoio: "1 250 € por mês, mais vales de refeição e apoio ao transporte",
    duracao: "Consulta o anúncio",
    fecha: "2026-12-14",
    link: "https://careers.meliorefoundation.org/en/postings/eccbbe79-329a-4dd8-8669-e2846a7f64bc",
    revisto: "2026-12-10"
  },
  {
    id: "proxima-fusion-estagio",
    titulo: "Estágio em política internacional na Proxima Fusion",
    entidade: "Proxima Fusion, empresa de energia de fusão (Munique)",
    tipo: "estagio", nivel: ["finalista",  "licenciado",  "mestrado"], destino: "ue",
    paraQuem: "Estudantes ou recém-licenciados em Estudos Europeus, Ciência Política, Relações Internacionais, Direito, Políticas Públicas ou Economia. Bom conhecimento do processo de decisão da UE e inglês profissional. Estágio presencial em Munique.",
    apoio: "Consulta o anúncio",
    duracao: "Consulta o anúncio",
    quando: "O anúncio não indica prazo: candidata-te quanto antes",
    link: "https://www.proximafusion.com/careers/open-position/international-policy-intern-4c4972b7",
    revisto: "2026-12-15"
  },
  {
    id: "seae-islandia",
    titulo: "Estágio remunerado na Delegação da UE na Islândia",
    entidade: "Serviço Europeu para a Ação Externa (Reiquiavique)",
    tipo: "estagio", nivel: ["licenciado",  "mestrado"], destino: "mundo",
    paraQuem: "Licenciatura em Relações Internacionais, Assuntos Europeus, Ciência Política, Jornalismo, Direito ou área próxima e menos de um ano de experiência profissional. Saber islandês é uma grande vantagem. Candidatura por email, com CV Europass.",
    apoio: "Bolsa mensal; viagem, visto, seguro e alojamento ficam a teu cargo",
    duracao: "Até 6 meses: março a agosto de 2027, ou final de julho de 2027 a janeiro de 2028",
    fecha: "2027-01-06",
    link: "https://www.eeas.europa.eu/delegations/iceland/funded-traineeships-young-graduates-eu-delegation-iceland-4_en",
    revisto: "2026-12-03"
  },
  {
    id: "amazon-politicas-publicas",
    titulo: "Estágio em políticas públicas da UE na Amazon (início no 1.º trimestre de 2027)",
    entidade: "Amazon, equipa de políticas públicas da UE (Bruxelas)",
    tipo: "estagio", nivel: ["finalista",  "mestrado"], destino: "ue",
    paraQuem: "Estudantes no último ou penúltimo ano de licenciatura ou mestrado em Políticas Públicas, Ciência Política ou Direito. Inglês C1. Tempo inteiro.",
    apoio: "Estágio pago, com apoio à mudança",
    duracao: "6 a 12 meses",
    sempreAberto: true,
    link: "https://www.amazon.jobs/en/jobs/10531399/public-policy-manager-intern-q1-2027-eu-public-policy-team",
    revisto: "2026-12-03"
  },
  {
    id: "fleishmanhillard-estagio",
    titulo: "Estágio em assuntos públicos de serviços financeiros na FleishmanHillard",
    entidade: "FleishmanHillard, consultora de assuntos públicos (Bruxelas)",
    tipo: "estagio", nivel: ["mestrado"], destino: "ue",
    paraQuem: "Estudantes de mestrado em Ciência Política, Gestão ou áreas com forte componente europeia, com interesse por economia e serviços financeiros. Inglês excelente.",
    apoio: "Estágio pago",
    duracao: "6 meses",
    sempreAberto: true,
    link: "https://fleishmanhillard.eu/job/graduate-intern-financial-services-public-affairs-consultancy-6-month-paid-internship/",
    revisto: "2026-12-03"
  },
  {
    id: "disinfolab-estagio",
    titulo: "Estágio em políticas e defesa de causas contra a desinformação no EU DisinfoLab",
    entidade: "EU DisinfoLab (Bruxelas)",
    tipo: "estagio", nivel: ["licenciatura",  "finalista",  "mestrado"], destino: "ue",
    paraQuem: "Só para quem está matriculado num curso, com acordo de estágio assinado pela universidade. Presença no escritório pelo menos 3 dias por semana.",
    apoio: "Não remunerado (segundo a lei belga)",
    duracao: "Mínimo de 5 meses, em 2027",
    sempreAberto: true,
    link: "https://www.disinfo.eu/work-with-us/policy-and-advocacy-internships/",
    revisto: "2026-12-03"
  },

  {
    id: "current-europe-estagio",
    titulo: "Estágio em política e investigação energética na currENT Europe",
    entidade: "currENT Europe, associação de tecnologias de redes elétricas (Bruxelas)",
    tipo: "estagio", nivel: ["mestrado"], destino: "ue",
    paraQuem: "Estudantes de mestrado ou recém-diplomados, de preferência em Assuntos Europeus, Ciência Política, Energia ou Economia. Inglês profissional. Tens de poder trabalhar na Bélgica e viver em Bruxelas; há 2 dias por semana de teletrabalho.",
    apoio: "Estágio remunerado (contrato CIP)",
    duracao: "6 meses a tempo inteiro, com início previsto em janeiro ou fevereiro de 2027",
    fecha: "2026-12-11",
    link: "https://www.currenteurope.eu/news/current-is-hiring-a-new-policy-research-trainee/",
    revisto: "2026-12-03"
  },
  {
    id: "eurosif-estagio",
    titulo: "Estágio em finanças sustentáveis no Eurosif",
    entidade: "Eurosif, Fórum Europeu de Investimento Sustentável (Bruxelas)",
    tipo: "estagio", nivel: ["licenciado",  "mestrado"], destino: "ue",
    paraQuem: "Licenciatura ou mestrado em Estudos Europeus, Ciência Política, Finanças, Economia, Gestão, Jornalismo ou Comunicação. Inglês fluente; o francês é uma vantagem. Tens de ter direito a trabalhar na Bélgica.",
    apoio: "Estágio remunerado (contrato CIP), com regime híbrido",
    duracao: "6 meses a partir de 1 de fevereiro de 2027, prolongável por mais 6",
    fecha: "2026-12-14",
    link: "https://www.eurosif.org/work-with-us/",
    revisto: "2026-12-03"
  },
  {
    id: "cepol-estagios",
    titulo: "Estágios na CEPOL, a Agência da UE para a Formação Policial (CEPOL/2026/INT/01)",
    entidade: "CEPOL (Budapeste e Bruxelas)",
    tipo: "estagio", nivel: ["licenciado", "mestrado"], destino: "ue",
    paraQuem: "Curso superior concluído (ou formação profissional relevante), inglês B2 ou superior e nacionalidade de um país da UE, de um país associado a Schengen ou de um país candidato. Em princípio, não podes ter trabalhado nem estagiado antes numa instituição ou agência da UE. Há duas vagas: planeamento em Budapeste e relações externas no gabinete de ligação em Bruxelas.",
    apoio: "Bolsa mensal de 25% do vencimento base de um funcionário AD 5, escalão 1",
    duracao: "6 meses, com início a partir de 1 de março de 2027",
    fecha: "2027-01-04T23:55+01:00",
    link: "https://www.cepol.europa.eu/work/trainee-2026-int-01",
    revisto: "2026-12-11"
  },
  {
    id: "wri-financiamento-ue",
    titulo: "Estágio em financiamento e relações com a UE no WRI Europe",
    entidade: "World Resources Institute Europe (Haia, Países Baixos)",
    tipo: "estagio", nivel: ["finalista", "mestrado"], destino: "ue",
    paraQuem: "Estudantes de Relações Internacionais, Estudos Europeus, Ambiente ou áreas próximas, de preferência em mestrado. Tens de estar inscrito numa universidade ou instituto dos Países Baixos durante todo o estágio.",
    apoio: "700 € por mês, 32 horas por semana, com algum teletrabalho",
    duracao: "6 meses, de 15 de março a setembro de 2027",
    fecha: "2027-01-01",
    link: "https://www.wri.org/careers/jobs/eu-funding-and-engagement-intern-2026-jr100591",
    revisto: "2026-12-11"
  },
  {
    id: "safe-estagio",
    titulo: "Estágio em assuntos europeus na Safe Food Advocacy Europe (SAFE)",
    entidade: "Safe Food Advocacy Europe (Bruxelas)",
    tipo: "estagio", nivel: ["mestrado"], destino: "ue",
    paraQuem: "Estudantes de mestrado, de preferência em Ciência Política, Direito, Economia ou Estudos Europeus, com acordo de estágio da universidade (de preferência com bolsa, por exemplo Erasmus+). Inglês excelente; o francês é uma vantagem.",
    apoio: "400 € por mês",
    duracao: "6 meses, a partir de fevereiro de 2027",
    fecha: "2027-01-08T12:00+01:00",
    link: "https://safefoodadvocacy.eu/about/work-with-us",
    revisto: "2026-12-15"
  },
  {
    id: "entsoe-estagio-juridico",
    titulo: "Estágio jurídico em direito da energia na ENTSO-E",
    entidade: "ENTSO-E, rede europeia dos operadores de transporte de eletricidade (Bruxelas)",
    tipo: "estagio", nivel: ["licenciatura",  "finalista",  "mestrado"], destino: "ue",
    paraQuem: "Estudantes de Direito a tempo inteiro, de preferência com foco em direito europeu ou da energia, com acordo de estágio da universidade e seguro de saúde. Cidadania da UE ou autorização de residência. Inglês excelente.",
    apoio: "Até 700 € por mês para despesas de mudança",
    duracao: "Mínimo de 5 meses",
    sempreAberto: true,
    link: "https://careers.entsoe.eu/jobs/7834158-legal-internship-energy-law",
    revisto: "2026-12-03"
  },

  /* ---------- BOLSAS DE ESTUDO ---------- */
  {
    id: "cdt-estagios",
    titulo: "Estágios no Centro de Tradução dos Organismos da UE (2027/28)",
    entidade: "Centro de Tradução dos Organismos da União Europeia (Luxemburgo)",
    tipo: "estagio", nivel: ["licenciado", "mestrado"], destino: "ue",
    paraQuem: "Licenciatura ou grau superior e nacionalidade de um país da UE. São seis vagas: especialista de língua croata, finlandesa e sueca, tecnologia da linguagem, gestão do fluxo de tradução e secção jurídica e de contratação pública. Não há vaga de especialista de língua portuguesa.",
    apoio: "Consulta o anúncio",
    duracao: "6 a 12 meses, no Luxemburgo",
    fecha: "2027-01-20T00:00+01:00",
    link: "https://eu-careers.europa.eu/jobs/traineeship-positions_en",
    revisto: "2026-12-28"
  },
  {
    id: "bce-supervisao-generalista",
    titulo: "Estágios em supervisão bancária no BCE: perfil generalista",
    entidade: "Banco Central Europeu (Frankfurt)",
    tipo: "estagio", nivel: ["licenciado", "mestrado"], destino: "ue",
    paraQuem: "Nacionalidade da UE e licenciatura (ou 180 créditos ECTS até ao fim do prazo) em Economia, Finanças, Gestão, Ciência Política, Relações Internacionais, Estudos Europeus, Administração Pública ou área próxima, com conhecimentos de banca, finanças ou regulação financeira. Inglês C1 e outra língua da UE em B1.",
    apoio: "1\u00a0170 € por mês, mais subsídio de alojamento",
    duracao: "6 meses, prolongável até 12, com início entre abril e outubro de 2027",
    fecha: "2027-01-11",
    link: "https://talent.ecb.europa.eu/careers/JobDetail/Traineeships-in-Banking-Supervision-Generalist-profile/15693",
    revisto: "2026-12-28"
  },
  {
    id: "bce-supervisao-juridico",
    titulo: "Estágios em supervisão bancária no BCE: perfil jurídico",
    entidade: "Banco Central Europeu (Frankfurt)",
    tipo: "estagio", nivel: ["licenciado", "mestrado"], destino: "ue",
    paraQuem: "Nacionalidade da UE e licenciatura em Direito (ou 180 créditos ECTS até ao fim do prazo), com conhecimentos de banca, finanças, supervisão bancária ou regulação financeira. Inglês C1 e outra língua da UE em B1.",
    apoio: "1\u00a0170 € por mês, mais subsídio de alojamento",
    duracao: "6 meses, prolongável até 12, com início entre abril e outubro de 2027",
    fecha: "2027-01-11",
    link: "https://talent.ecb.europa.eu/careers/JobDetail/Traineeships-in-Banking-Supervision-Legal-profile/15696",
    revisto: "2026-12-28"
  },
  {
    id: "seae-cabo-verde",
    titulo: "Estágios remunerados na secção política, de imprensa e informação da Delegação da UE em Cabo Verde",
    entidade: "Serviço Europeu para a Ação Externa (Cabo Verde)",
    tipo: "estagio", nivel: ["licenciado", "mestrado"], destino: "mundo",
    paraQuem: "Licenciatura em Relações Internacionais, Direito, Economia, Comunicação ou Ciência Política e menos de um ano de experiência profissional depois do curso. Português e inglês fluentes; o francês é uma vantagem. Candidatura por email, com CV Europass, carta de apresentação e formulário de candidatura.",
    apoio: "Bolsa mensal; viagem, visto, seguro e alojamento ficam a teu cargo",
    duracao: "Até 6 meses: abril a setembro de 2027, ou outubro de 2027 a março de 2028",
    fecha: "2027-01-15",
    link: "https://www.eeas.europa.eu/delegations/cabo-verde/trainee-political-press-and-information-section-eu-delegation-cabo-verde_en",
    revisto: "2026-12-28"
  },
  {
    id: "eiffel",
    titulo: "Bolsas France Excellence Eiffel",
    entidade: "Ministério dos Negócios Estrangeiros de França · Campus France",
    tipo: "bolsa", nivel: ["licenciado", "mestrado"], destino: "franca",
    paraQuem: "Estudantes estrangeiros até 29 anos (mestrado) ou 35 anos (doutoramento). Só a universidade francesa pode apresentar a candidatura. Confirma a elegibilidade de cidadãos da UE nas regras.",
    apoio: "Bolsa mensal e outras despesas (ver regras).",
    duracao: "12 a 24 meses (mestrado)",
    quando: "A universidade envia a candidatura à Campus France até 6 de janeiro de 2027. Cada universidade tem um prazo interno anterior, por isso contacta-a já.",
    link: "https://www.campusfrance.org/en/france-excellence-eiffel-scholarship-program",
    revisto: "2026-11-22"
  },
  {
    id: "erasmus-mundus",
    titulo: "Mestrados Erasmus Mundus",
    entidade: "Comissão Europeia (EACEA)",
    tipo: "bolsa", nivel: ["finalista", "licenciado"], destino: "ue",
    paraQuem: "Licenciados de todo o mundo. Cada mestrado tem as suas regras e datas, e nem todos dão bolsa.",
    apoio: "1 400 € por mês, até 24 meses",
    duracao: "1 a 2 anos",
    quando: "Cada mestrado tem o seu prazo: consulta-o no catálogo",
    link: "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en",
    revisto: "2026-11-22"
  },
  {
    id: "fulbright",
    titulo: "Bolsas Fulbright para estudantes portugueses",
    entidade: "Comissão Fulbright Portugal (com a FCT e outros parceiros)",
    tipo: "bolsa", nivel: ["licenciado", "mestrado", "doutoramento"], destino: "eua",
    paraQuem: "Estudantes, investigadores e professores portugueses. Há bolsas para mestrado, doutoramento e investigação.",
    apoio: "Varia por bolsa.",
    duracao: "Varia por bolsa",
    quando: "Concurso anual: confirma as datas no site oficial.",
    link: "https://www.fulbright.pt/",
    revisto: "2026-11-22"
  },
  {
    id: "la-caixa",
    titulo: "Bolsas «la Caixa» de pós-graduação no estrangeiro",
    entidade: "Fundação «la Caixa»",
    tipo: "bolsa", nivel: ["finalista", "licenciado"], destino: "mundo",
    paraQuem: "Nacionalidade portuguesa ou espanhola. São 100 bolsas para pós-graduação em universidades do Espaço Europeu de Educação Superior, da América do Norte ou da Ásia-Pacífico.",
    apoio: "Propinas, viagem e subsídio mensal (ver regras do concurso).",
    duracao: "1 a 2 anos",
    fecha: "2027-01-21T14:00+01:00",
    recorrente: "Concurso anual",
    link: "https://fundacaolacaixa.pt/pt/bolsas-pos-graduacao-no-estrangeiro",
    revisto: "2026-11-22"
  },

  /* ---------- MOBILIDADE ---------- */
  {
    id: "erasmus-plus",
    titulo: "Erasmus+: estudar ou estagiar noutro país",
    entidade: "Comissão Europeia · Gabinete de Relações Internacionais da tua universidade",
    tipo: "mobilidade", nivel: ["licenciatura", "finalista", "mestrado", "doutoramento"], destino: "ue",
    paraQuem: "Estudantes inscritos no ensino superior. Também há estágios Erasmus+ para recém-licenciados (até 12 meses após o curso).",
    apoio: "Bolsa mensal conforme o país de destino.",
    duracao: "2 a 12 meses",
    quando: "A convocatória Erasmus+ 2027 abriu a 18 de novembro de 2026. Não te candidatas diretamente à Comissão: as datas são as da tua universidade (habitualmente no início do ano civil). A partir de 2027, o Reino Unido e a Suíça passam a estar associados ao programa, desde que cumpram as condições dos respetivos acordos.",
    link: "https://erasmus-plus.ec.europa.eu/opportunities/opportunities-for-individuals/students",
    revisto: "2026-12-03"
  },
  {
    id: "discovereu",
    titulo: "DiscoverEU: passe de comboio para jovens de 18 anos",
    entidade: "Comissão Europeia",
    tipo: "mobilidade", nivel: ["secundario", "licenciatura"], destino: "ue",
    paraQuem: "Jovens com 18 anos, cidadãos ou residentes na UE. É preciso responder a um questionário.",
    apoio: "Passe de viagem (sobretudo comboio) e cartão de descontos.",
    duracao: "Até 30 dias de viagem",
    quando: "A próxima ronda é na primavera de 2027, para quem nasceu entre 1 de julho de 2008 e 30 de junho de 2009",
    link: "https://youth.europa.eu/discoverEU",
    revisto: "2026-12-15"
  },

  /* ---------- VOLUNTARIADO ---------- */
  {
    id: "corpo-solidariedade",
    titulo: "Corpo Europeu de Solidariedade",
    entidade: "Comissão Europeia",
    tipo: "voluntariado", nivel: ["todos"], destino: "ue",
    paraQuem: "Jovens dos 18 aos 30 anos que vivam num país participante. Podes fazer voluntariado em Portugal ou no estrangeiro, sozinho ou em equipa, em áreas como a cultura, o ambiente, a saúde ou o desporto. Dos 18 aos 35 anos, há também voluntariado em ajuda humanitária em países fora da UE, com formação obrigatória.",
    apoio: "No voluntariado: viagem de ida e volta, alojamento, alimentação, seguro e dinheiro de bolso. Não pagas nada para participar.",
    duracao: "2 semanas a 12 meses",
    passos: [
      "Regista-te no portal do Corpo Europeu de Solidariedade (a partir dos 17 anos; as atividades começam aos 18).",
      "Candidata-te às oportunidades do portal. As organizações também te podem contactar se o teu perfil lhes interessar.",
      "Atenção: a inscrição não garante uma vaga.",
      "Podes fazer voluntariado individual (normalmente de 2 a 12 meses), em equipa (de 2 semanas a 2 meses) ou criar um projeto de solidariedade no teu país com um grupo de pelo menos cinco jovens (de 2 a 12 meses, com 630 € por mês para o projeto).",
      "No fim do voluntariado recebes o certificado Youthpass (Passe Jovem)."
    ],
    gestao: "Agência Nacional Erasmus+ Juventude/Desporto e Corpo Europeu de Solidariedade, em Braga.",
    aviso: "O programa atual (2021 a 2027) já não inclui estágios nem empregos.",
    sempreAberto: true,
    link: "https://youth.europa.eu/solidarity_pt",
    revisto: "2026-12-13"
  },
  {
    id: "unv",
    titulo: "Voluntários das Nações Unidas (UNV)",
    entidade: "Programa de Voluntários da ONU",
    tipo: "voluntariado", nivel: ["licenciado", "mestrado"], destino: "mundo",
    paraQuem: "Há missões presenciais e online, incluindo missões para jovens (UN Youth Volunteers).",
    apoio: "Subsídio de subsistência nas missões presenciais.",
    duracao: "Varia",
    sempreAberto: true,
    link: "https://www.unv.org/",
    revisto: "2026-11-22"
  },

  /* ---------- EVENTOS E PROGRAMAS PARA JOVENS ---------- */
  {
    id: "eye-2027",
    titulo: "European Youth Event 2027 (Estrasburgo)",
    entidade: "Parlamento Europeu",
    tipo: "evento", nivel: ["todos"], destino: "ue",
    paraQuem: "Jovens dos 16 aos 30 anos. O evento é a 18 e 19 de junho de 2027, em Estrasburgo.",
    apoio: "Participação gratuita. A viagem e o alojamento ficam por tua conta.",
    duracao: "2 dias",
    quando: "As inscrições individuais abrem em fevereiro de 2027",
    link: "https://european-youth-event.europarl.europa.eu/en",
    revisto: "2026-11-22"
  },
  {
    id: "embaixadores-cultura",
    titulo: "Rede de Jovens Embaixadores da Cultura da Comissão Europeia",
    entidade: "Comissão Europeia, DG Educação, Juventude, Desporto e Cultura",
    tipo: "evento", nivel: ["licenciatura", "finalista", "licenciado", "mestrado"], destino: "ue",
    paraQuem: "Jovens dos 18 aos 29 anos com conhecimentos ou experiência na área da cultura. Lê a convocatória completa na página oficial antes de te candidatares.",
    apoio: "Fazes parte de um grupo de peritos informal que leva a voz dos jovens às decisões da UE na área da cultura.",
    duracao: "Mandato de três anos, renovável",
    quando: "Candidatura por email até à meia-noite (hora de Bruxelas) de 4 de janeiro de 2027",
    fecha: "2027-01-04",
    link: "https://youth.europa.eu/news/call-applications-join-new-youth-cultural-ambassadors-network_en",
    revisto: "2026-12-28"
  },
  {
    id: "embaixadores-eu-careers",
    titulo: "Embaixador/a EU Careers 2027/28",
    entidade: "EPSO",
    tipo: "evento", nivel: ["licenciatura", "finalista", "mestrado"], destino: "portugal",
    paraQuem: "Estudantes de universidades participantes, com cidadania da UE e inglês fluente. Formação obrigatória em outubro de 2027; mandato de outubro de 2027 a setembro de 2028.",
    apoio: "Formação da EPSO e experiência de comunicação institucional.",
    duracao: "1 ano letivo",
    indicativo: true, quando: "Seleção prevista para fevereiro e março de 2027",
    link: "https://selection.eu-careers.europa.eu/job-opportunities/eu-careers-student-ambassadors/participating-unversities",
    revisto: "2026-11-21"
  },

  /* ---------- CURSOS GRATUITOS ---------- */
  {
    id: "eu-academy",
    titulo: "EU Academy: cursos gratuitos da UE",
    entidade: "Comissão Europeia",
    tipo: "curso", nivel: ["todos"], destino: "online",
    paraQuem: "Qualquer pessoa. Cursos sobre políticas da UE, línguas, digital e mais.",
    aviso: "Atualizado a 24/11/2026: a Comissão Europeia desativou o acesso público à plataforma devido a um incidente de cibersegurança que envolve dados pessoais dos utilizadores. Se tens conta, está atento a emails ou mensagens suspeitas e não partilhes dados pessoais com contactos novos. A reabertura está prevista para 14 de janeiro de 2027, numa nova plataforma em que será preciso criar uma conta nova.",
    avisoLink: "https://academy.europa.eu/moodle-maintenance.html",
    apoio: "Gratuito, com distintivos (badges) ao concluir os cursos.",
    duracao: "Ao teu ritmo",
    sempreAberto: true, indisponivel: true,
    link: "https://academy.europa.eu/",
    revisto: "2026-11-24"
  },
  {
    id: "epso-preparacao",
    titulo: "Preparação para os testes da EPSO",
    entidade: "EPSO",
    tipo: "curso", nivel: ["todos"], destino: "online",
    paraQuem: "Quem quer preparar um concurso ou seleção de agentes contratuais.",
    apoio: "Testes de exemplo, vídeos tutoriais e o assistente de IA Epsy, tudo gratuito.",
    duracao: "Ao teu ritmo",
    sempreAberto: true,
    link: "https://selection.eu-careers.europa.eu/en/selection-procedure/epso-tests",
    revisto: "2026-11-21"
  },
  {
    id: "mooc-politica-coesao",
    titulo: "Curso online gratuito sobre a política de coesão da UE (Covering Cohesion Policy in Europe)",
    entidade: "Comissão Europeia, com seis universidades europeias e duas associações de jornalistas",
    tipo: "curso", nivel: ["todos"], destino: "online",
    paraQuem: "Estudantes de Jornalismo, profissionais e qualquer pessoa interessada em assuntos europeus.",
    apoio: "Gratuito, em todas as línguas oficiais da UE.",
    duracao: "14 módulos, ao longo de um semestre",
    sempreAberto: true,
    link: "https://ec.europa.eu/regional_policy/information-sources/mooc_en",
    revisto: "2026-12-28"
  },
  {
    id: "data-europa-academy",
    titulo: "Academia data.europa: formação gratuita em dados abertos",
    entidade: "Portal Europeu de Dados (data.europa.eu)",
    tipo: "curso", nivel: ["todos"], destino: "online",
    paraQuem: "Quem trabalha com dados abertos ou se interessa pelo tema, incluindo estudantes.",
    apoio: "Gratuito. Webinars mensais e percursos de aprendizagem ao teu ritmo, com certificado no fim de cada percurso.",
    duracao: "Ao teu ritmo",
    sempreAberto: true,
    link: "https://data.europa.eu/en/academy",
    revisto: "2026-12-28"
  }
];

const EPSO_PREVISTOS = [
  { mes: "2027-02", texto: "AST: assistentes de trabalho parlamentar", en: "AST: assistants in parliamentary work" },
  { mes: "2027-04", texto: "AD: segurança, defesa e assuntos internacionais", en: "AD: security, defence and international affairs" },
  { mes: "2027-05", texto: "AST: revisores e editores (Luxemburgo)", en: "AST: proofreaders and editors (Luxembourg)" },
  { mes: "2027-06", texto: "AD: tradutores, incluindo português", en: "AD: translators, including Portuguese" },
  { mes: "2027-07", texto: "AD: juristas-linguistas", en: "AD: lawyer-linguists" },
  { mes: "2027-09", texto: "AD: gestão financeira", en: "AD: financial management" },
  { mes: "2027-11", texto: "AST: informática (TIC)", en: "AST: ICT" }
];

/* Textos em inglês britânico de cada oportunidade (pelo id). Só é preciso pôr os campos
   que mudam; o que faltar aparece em português. */
const EN_DADOS = {
  "saa-estagio": { titulo: "EU public affairs and communication internship at the Society of Audiovisual Authors (SAA)", entidade: "Society of Audiovisual Authors (Brussels)", paraQuem: "Master's students in political science, European studies, media or communication, with an internship agreement from the university. Interest in copyright, AI and EU policy. Excellent written English.", apoio: "€600 a month", duracao: "5 months (1 March to 30 July 2027)" },
  "tjue-juristas-ad7": { titulo: "Lawyer-linguists (AD 7) at the Court of Justice of the EU", entidade: "EPSO · Court of Justice of the EU (Luxembourg)", paraQuem: "Law degree. Target languages: BG, DE, EL, ES, GA, MT, NL and RO (Portuguese is not included).", apoio: "Permanent post as an EU official (grade AD 7).", duracao: "Career" },
  "epso-juristas-pt": { titulo: "Lawyer-linguists including Portuguese (EPSO/AD/432/26)", paraQuem: "A completed law degree. You need Portuguese at C2 (native level) and at least two other official EU languages at C1. If your law degree lasted three years, one year of legal experience is also required. There are 25 places for Portuguese.", apoio: "Permanent post as an EU official (grade AD 7) at the European Parliament, the Council or the Commission.", duracao: "Career" },
  "epso-lawyers-1": { titulo: 'EPSO "Lawyers 1" competition (AD 7), 4 fields of law', paraQuem: "Background in law.", apoio: "Permanent post as an EU official.", duracao: "Career", quando: "Expected in March 2027" },
  "epso-lawyers-2": { titulo: 'EPSO "Lawyers 2" competition (AD 7), 4 fields of law', paraQuem: "Background in law.", apoio: "Permanent post as an EU official.", duracao: "Career", quando: "Expected in March 2027" },
  "cast": { titulo: "Contract staff (CAST Permanent)", entidade: "EPSO · EU institutions and agencies", paraQuem: "Profiles in administration, communication, finance, law, IT and translation. Function group IV requires at least three years of completed university studies.", apoio: "Paid contract at an EU institution or agency (including in Lisbon).", duracao: "Renewable fixed-term contracts" },
  "temporarios-ue": { titulo: "Temporary and contract staff jobs", entidade: "EU institutions and agencies", paraQuem: "Varies by vacancy. There are posts at agencies based in Lisbon (EMSA, EUDA).", apoio: "Paid contract.", duracao: "Varies" },
  "tce-estagios": { titulo: "Artificial intelligence traineeships at the European Court of Auditors", entidade: "European Court of Auditors (Luxembourg)", paraQuem: "Nationality of an EU country and a degree of at least three years (or ongoing doctoral studies) in artificial intelligence, computer science, data science or a closely related field. English at C1. You must not have worked at an EU institution or agency before, including as a trainee.", apoio: "€2,500 a month", duracao: "6 months (sessions starting 1 April and 1 October)", quando: "Applications for the April 2027 session closed on 30 November 2026. The dates for the October 2027 session have not been published yet." },
  "eurocities-estagio": { titulo: "Policy and advocacy traineeship at Eurocities", entidade: "Eurocities (Brussels)", paraQuem: "Bachelor's or master's students enrolled for the whole traineeship, in political science, EU affairs, law, economics, urban studies or a related field. Excellent English. Starts in February 2027.", apoio: "You must have a grant (for example, Erasmus+) and an agreement with your university. Eurocities reimburses public transport in Belgium.", duracao: "6 months" },
  "esa-relacoes-externas": { titulo: "Traineeship in the External Relations Department of the European Space Agency (ESA)", entidade: "ESA (Paris)", paraQuem: "Master's students, preferably in their final or penultimate year, enrolled for the whole traineeship. English or French. Open to nationals of Portugal and other ESA Member States.", apoio: "See the conditions on the ESA internships page.", duracao: "3 to 6 months, starting from February 2027" },
  "euaa-estagio": { titulo: "Traineeship at the EU Agency for Asylum (EUAA)", paraQuem: "First cycle of higher education completed, or at least three years of studies completed before the traineeship starts. Starts in March or April 2027.", apoio: "€1,500 a month", duracao: "Up to 6 months" },
  "conselho-estagios": { titulo: "Traineeships at the Council of the EU", entidade: "General Secretariat of the Council (Brussels)", paraQuem: "EU citizenship, a bachelor's degree, very good English or French and another EU language, and no previous traineeship or job of more than six weeks at an EU institution.", apoio: "Paid traineeship with allowances.", duracao: "5 months (September 2027 to January 2028)", quando: "Applications from 8 February 2027" },
  "tjue-redes": { titulo: "Social media content creator at the Court of Justice of the EU", entidade: "Court of Justice of the EU (Luxembourg)", paraQuem: "EU nationality, at least 3 years of higher education with a diploma, thorough knowledge of one EU language and satisfactory knowledge of another, with excellent English or French and good knowledge of the other. A communication degree and audiovisual experience are an advantage.", apoio: "Contract staff post (function group IV)", duracao: "See the vacancy notice" },
  "euaa-imprensa": { titulo: "Press and communications officer at the EUAA", entidade: "EU Agency for Asylum (Valletta, Malta)", paraQuem: "Temporary staff post at grade AD 5. Check the education and experience requirements in the vacancy notice.", apoio: "Temporary staff contract (AD 5)", duracao: "See the vacancy notice" },
  "rtd-comunicacao": { titulo: "Information and communication officer at DG Research and Innovation", entidade: "European Commission, DG RTD (Brussels)", paraQuem: "Proven experience organising large events and in publications. Fluent English; French is an advantage. Apply by email, with your CV and the application form in a single PDF.", apoio: "Contract staff post (function group IV)", duracao: "See the vacancy notice" },
  "ela-comunicacao": { titulo: "Senior communications officer at the European Labour Authority", entidade: "European Labour Authority (Bratislava)", paraQuem: "At least 9 years of professional experience after your degree. This is a senior post, not an entry-level one.", apoio: "Temporary staff contract (AD 8)", duracao: "See the vacancy notice" },
  "tjue-estagios": { titulo: "Traineeships at the Court of Justice of the EU", entidade: "Court of Justice of the EU (Luxembourg)", paraQuem: "Nationality of an EU country and a university degree in any field (in the judges' chambers, law, political science, economics or a related field). Thorough knowledge of one official EU language, good knowledge of another and good French or English. No more than 6 weeks of previous experience in an EU institution.", apoio: "About €2,400 a month", duracao: "3 to 5 months (sessions starting 1 March and 1 October)", quando: "Applications expected from February to April 2027, for the traineeship from October 2027 to February 2028", recorrente: "Two application rounds a year: February to April and July to September" },
  "bce-estagios": { titulo: "Traineeships at the European Central Bank (ECB)", entidade: "European Central Bank (Frankfurt)", paraQuem: "Students (including PhD students) or recent graduates with at least a bachelor's degree, EU nationality, fluent English and another EU language. No more than 12 months of professional experience.", apoio: "€1,170 a month, and the ECB pays for accommodation if you come from more than 50 km away", duracao: "3 to 6 months, extendable up to 12", quando: "Vacancies published throughout the year on the ECB careers portal" },
  "bei-estagios": { titulo: "Traineeships at the European Investment Bank (EIB)", entidade: "European Investment Bank (Luxembourg)", paraQuem: "Final-year students and recent graduates with less than one year of professional experience, EU nationality and English and/or French.", apoio: "€2,100 a month (adjusted outside Luxembourg), plus €500 for travel if you live more than 50 km away", duracao: "3 to 5 months", quando: "Two intakes a year, in March and April and in September and October; each is announced about 4 months in advance" },
  "cese-estagios": { titulo: "Traineeships at the European Economic and Social Committee (EESC)", entidade: "EESC (Brussels)", paraQuem: "Higher education graduates. There are also short traineeships of 1 to 3 months for students who need a traineeship to complete their degree.", apoio: "€1,538.88 a month for the long traineeship (rate in force until 15 February 2027)", duracao: "5 months (starting 16 February or 16 September)", quando: "Applications from 3 January to 31 March (traineeship starting in September) and from 1 July to 30 September (traineeship starting in February)" },
  "cdr-cicero": { titulo: "Cicero traineeships at the European Committee of the Regions", entidade: "European Committee of the Regions (Brussels)", paraQuem: "A full bachelor's degree or at least 3 years of higher education by the deadline, fluency in one EU language and satisfactory English or French. No more than 8 weeks of previous experience in an EU institution.", apoio: "About €1,538 a month", duracao: "5 months (16 September 2027 to 15 February 2028)", recorrente: "Two application rounds a year: 1 July to 1 October (spring session) and 6 January to 31 March (autumn session)" },
  "provedor-estagios": { titulo: "Traineeships at the European Ombudsman", entidade: "European Ombudsman (Strasbourg or Brussels)", paraQuem: "Nationality of an EU country (or a candidate country), a degree of at least three years, thorough knowledge of one official EU language and very good knowledge of another. Your CV must be in English.", apoio: "A monthly grant of 25% of the basic salary of an AD 6, step 1 official", duracao: "12 months, from 1 September", quando: "Notices expected in February 2027; in 2026, the deadlines were in March", recorrente: "One application round a year, with notices usually in February" },
  "blue-book": { titulo: "Blue Book traineeship (European Commission)", entidade: "European Commission, EEAS, EDPS and other EU bodies", paraQuem: "A completed bachelor's degree of at least 3 years, with the diploma in hand when you apply. English, French or German at C1 and another EU language at B2. No more than 6 weeks of previous experience at the EU institutions.", apoio: "Around €1,538 a month (2026 figure)", duracao: "5 months (1 October 2027 to 29 February 2028)", recorrente: "Two application rounds a year: February to March and July to September" },
  "schuman": { titulo: "Schuman traineeships at the European Parliament", entidade: "European Parliament", paraQuem: "Aged 18 or over, nationality of an EU country, a full university degree and the language requirements. You must not have worked or done a traineeship for more than two months at an EU institution.", apoio: "Monthly allowance (varies with the place of assignment).", duracao: "5 months", recorrente: "Two application rounds a year: in May (traineeship from October to February) and in October (traineeship from March to July)" },
  "jpd": { entidade: "European External Action Service", paraQuem: "EU nationals with a master's degree and excellent English and/or French. Applications go through the national authority.", apoio: "€2,500 a month, plus €1,700 a month for accommodation and contributions towards travel and insurance", duracao: "12 months, renewable for another 12", quando: "A call every two years. The call for the 2026 to 2028 round has closed." },
  "agencias-estagios": { titulo: "Traineeships at EU agencies and bodies (EBA, ECDC, EMA and others)", entidade: "EU agencies and bodies", paraQuem: "Varies by agency.", apoio: "Usually paid.", duracao: "Varies: EMA 10 months, EUDA up to 11, EASA 12, Translation Centre 3 to 12 months" },
  "inov-contacto": { titulo: "INOV Contacto: paid international traineeships", paraQuem: "A completed bachelor's or integrated master's degree, legal residence in Portugal and aged up to 29. You can only take part once.", apoio: "A monthly grant of 2.76 × IAS and a meal allowance. During the phase abroad, also travel, an accommodation allowance and insurance.", duracao: "Varies by edition", quando: "Applications for the 29th edition closed on 16 October 2026. The next edition is announced on the official website." },
  "onu-estagios": { titulo: "United Nations internships", entidade: "UN Secretariat and agencies", paraQuem: "Students or recent graduates. Vacancies are published throughout the year.", apoio: "At the UN Secretariat internships are unpaid; at the agencies it varies.", duracao: "2 to 6 months" },
  "cdt-estagios": { titulo: "Traineeships at the Translation Centre for the Bodies of the EU (2027/28)", entidade: "Translation Centre for the Bodies of the European Union (Luxembourg)", paraQuem: "A bachelor's degree or higher and nationality of an EU country. There are six places: Croatian, Finnish and Swedish language specialists, language technology, translation workflow and the legal and procurement section. There is no Portuguese language specialist place.", apoio: "See the vacancy notice", duracao: "6 to 12 months, in Luxembourg" },
  "bce-supervisao-generalista": { titulo: "Banking supervision traineeships at the ECB: generalist profile", entidade: "European Central Bank (Frankfurt)", paraQuem: "EU nationality and a bachelor's degree (or 180 ECTS credits by the closing date) in economics, finance, business administration, political science, international relations, European studies, public administration or a related field, with knowledge of banking, finance or financial regulation. English at C1 and another EU language at B1.", apoio: "€1,170 a month, plus an accommodation allowance", duracao: "6 months, extendable up to 12, starting between April and October 2027" },
  "bce-supervisao-juridico": { titulo: "Banking supervision traineeships at the ECB: legal profile", entidade: "European Central Bank (Frankfurt)", paraQuem: "EU nationality and a bachelor's degree in law (or 180 ECTS credits by the closing date), with knowledge of banking, finance, banking supervision or financial regulation. English at C1 and another EU language at B1.", apoio: "€1,170 a month, plus an accommodation allowance", duracao: "6 months, extendable up to 12, starting between April and October 2027" },
  "seae-cabo-verde": { titulo: "Paid traineeships in the Political, Press and Information Section of the EU Delegation to Cabo Verde", entidade: "European External Action Service (Cabo Verde)", paraQuem: "A bachelor's degree in international relations, law, economics, communication or political science, and less than a year of professional experience after graduating. Fluent Portuguese and English; French is an advantage. Apply by email with a Europass CV, a cover letter and the application form.", apoio: "Monthly grant; travel, visa, insurance and accommodation are at your own expense", duracao: "Up to 6 months: April to September 2027, or October 2027 to March 2028" },
  "mooc-politica-coesao": { titulo: "Free online course on EU cohesion policy (Covering Cohesion Policy in Europe)", entidade: "European Commission, with six European universities and two journalists' associations", paraQuem: "Journalism students, professionals and anyone interested in EU affairs.", apoio: "Free, in all official EU languages.", duracao: "14 modules over one semester" },
  "data-europa-academy": { titulo: "data.europa academy: free training on open data", entidade: "European Data Portal (data.europa.eu)", paraQuem: "Anyone who works with or is interested in open data, including students.", apoio: "Free. Monthly webinars and self-paced learning paths, with a certificate at the end of each path.", duracao: "At your own pace" },
  "eiffel": { titulo: "France Excellence Eiffel scholarships", entidade: "French Ministry for Europe and Foreign Affairs · Campus France", paraQuem: "International students aged up to 29 (master's) or 35 (PhD). Only the French university can submit the application. Check the rules to see whether EU citizens are eligible.", apoio: "Monthly allowance and other costs (see the rules).", duracao: "12 to 24 months (master's)", quando: "The university sends the application to Campus France by 6 January 2027. Each university has an earlier internal deadline, so contact yours now." },
  "erasmus-mundus": { titulo: "Erasmus Mundus Joint Masters", entidade: "European Commission (EACEA)", paraQuem: "Graduates from all over the world. Each master's has its own rules and dates, and not all of them offer scholarships.", apoio: "€1,400 a month, for up to 24 months", duracao: "1 to 2 years", quando: "Each master's has its own deadline: check it in the catalogue" },
  "fulbright": { titulo: "Fulbright scholarships for Portuguese students", entidade: "Fulbright Commission Portugal (with FCT and other partners)", paraQuem: "Portuguese students, researchers and teachers. There are scholarships for master's degrees, PhDs and research.", apoio: "Varies by scholarship.", duracao: "Varies by scholarship", quando: "Annual call: check the dates on the official website." },
  "la-caixa": { titulo: '"la Caixa" scholarships for postgraduate studies abroad', entidade: '"la Caixa" Foundation', paraQuem: "Portuguese or Spanish nationality. There are 100 scholarships for postgraduate studies at universities in the European Higher Education Area, North America or Asia-Pacific.", apoio: "Tuition fees, travel and a monthly allowance (see the call rules).", duracao: "1 to 2 years", recorrente: "Annual call" },
  "erasmus-plus": { titulo: "Erasmus+: study or do a traineeship in another country", entidade: "European Commission · your university's International Relations Office", paraQuem: "Students enrolled in higher education. There are also Erasmus+ traineeships for recent graduates (up to 12 months after finishing your degree).", apoio: "Monthly grant depending on the destination country.", duracao: "2 to 12 months", quando: "The Erasmus+ 2027 call opened on 18 November 2026. You do not apply to the Commission directly: the dates are set by your university (usually at the start of the calendar year). From 2027, the United Kingdom and Switzerland become associated to the programme, provided they meet the conditions of their association agreements." },
  "discovereu": { titulo: "DiscoverEU: a travel pass for young people aged 18", entidade: "European Commission", paraQuem: "Young people aged 18 who are EU citizens or residents. You have to answer a short quiz.", apoio: "A travel pass (mainly by train) and a discount card.", duracao: "Up to 30 days of travel", quando: "The next round is in spring 2027, for people born between 1 July 2008 and 30 June 2009" },
  "corpo-solidariedade": { titulo: "European Solidarity Corps", entidade: "European Commission", paraQuem: "Young people aged 18 to 30 who live in a participating country. You can volunteer in Portugal or abroad, alone or in a team, in areas such as culture, the environment, health or sport. From 18 to 35, there is also humanitarian aid volunteering in countries outside the EU, with compulsory training.", apoio: "For volunteering: return travel, accommodation, food, insurance and pocket money. You pay nothing to take part.", duracao: "2 weeks to 12 months", passos: ["Register on the European Solidarity Corps portal (from age 17; activities start at 18).", "Apply for opportunities on the portal. Organisations can also contact you if your profile interests them.", "Note: registering does not guarantee a place.", "You can volunteer individually (usually 2 to 12 months), in a team (2 weeks to 2 months) or set up a solidarity project in your country with a group of at least five young people (2 to 12 months, with €630 a month for the project).", "At the end of your volunteering you receive a Youthpass certificate."], gestao: "Erasmus+ Youth/Sport and European Solidarity Corps National Agency, in Braga.", aviso: "The current programme (2021 to 2027) no longer includes traineeships or jobs." },
  "unv": { titulo: "United Nations Volunteers (UNV)", entidade: "UN Volunteers programme", paraQuem: "There are onsite and online assignments, including assignments for young people (UN Youth Volunteers).", apoio: "Living allowance for onsite assignments.", duracao: "Varies" },
  "eye-2027": { titulo: "European Youth Event 2027 (Strasbourg)", entidade: "European Parliament", paraQuem: "Young people aged 16 to 30. The event takes place on 18 and 19 June 2027 in Strasbourg.", apoio: "Free to attend. Travel and accommodation are at your own expense.", duracao: "2 days", quando: "Individual registration opens in February 2027" },
  "embaixadores-cultura": { titulo: "European Commission Youth Cultural Ambassadors Network", entidade: "European Commission, DG Education, Youth, Sport and Culture", paraQuem: "Young people aged 18 to 29 with expertise or experience in culture. Read the full call for applications on the official page before you apply.", apoio: "You join an informal expert group that brings young people's voices into EU decision-making on culture.", duracao: "Renewable three-year mandate", quando: "Apply by email by midnight (Brussels time) on 4 January 2027" },
  "embaixadores-eu-careers": { titulo: "EU Careers Ambassador 2027/28", paraQuem: "Students at participating universities, with EU citizenship and fluent English. Compulsory training in October 2027; the term runs from October 2027 to September 2028.", apoio: "Training from EPSO and experience in institutional communication.", duracao: "1 academic year", quando: "Selection expected in February and March 2027" },
  "eu-academy": { titulo: "EU Academy: free EU courses", entidade: "European Commission", paraQuem: "Anyone. Courses on EU policies, languages, digital skills and more.", aviso: "Updated 24/11/2026: the European Commission has disabled public access to the platform following a cybersecurity incident involving users' personal data. If you have an account, watch out for suspicious emails or messages and do not share personal information with new contacts. Reopening is planned for 14 January 2027, on a new platform where you will need to create a new account.", apoio: "Free, with badges when you complete courses.", duracao: "At your own pace" },
  "epso-preparacao": { titulo: "Preparing for EPSO tests", paraQuem: "Anyone preparing for a competition or a contract staff selection.", apoio: "Sample tests, tutorial videos and the Epsy AI assistant, all free of charge.", duracao: "At your own pace" },
  "comp-case-handler": { titulo: "Merger case handler at DG Competition (AD 5 to AD 7)", entidade: "European Commission, DG COMP (Brussels)", paraQuem: "Temporary staff post in the mergers unit (E.4), in the field of law. Check the education and experience requirements in the vacancy notice.", apoio: "Temporary staff contract (AD 5 to AD 7)", duracao: "See the vacancy notice" },
  "enest-legal-officer": { titulo: "Legal officer for enlargement at DG Neighbourhood and Enlargement (AD 5 to AD 7)", entidade: "European Commission, DG ENEST (Brussels)", paraQuem: "Temporary staff post on the legal side of enlargement. Check the education and experience requirements in the vacancy notice.", apoio: "Temporary staff contract (AD 5 to AD 7)", duracao: "See the vacancy notice" },
  "estat-legal-assistant": { titulo: "Legal assistant for procurement and grants at Eurostat (AST 1 to AST 3)", entidade: "European Commission, Eurostat (Luxembourg)", paraQuem: "Temporary staff post as an assistant (AST 1 to AST 3), one of the entry grades. Check the education and experience requirements in the vacancy notice.", apoio: "Temporary staff contract (AST 1 to AST 3)", duracao: "See the vacancy notice" },
  "cedefop-campanhas": { titulo: "Campaign and communication expert at Cedefop (AD 5)", entidade: "Cedefop (Thessaloniki, Greece)", paraQuem: "Temporary staff post at grade AD 5 in communication. Check the education and experience requirements in the vacancy notice.", apoio: "Temporary staff contract (AD 5)", duracao: "See the vacancy notice" },
  "milltown-policy-analyst": { titulo: "EU policy analyst at Milltown Partners", entidade: "Milltown Partners, public affairs consultancy (Brussels)", paraQuem: "A first job for people who already have at least 6 months of experience at a consultancy. Knowledge of EU digital policy and fluent English.", apoio: "€42,000 to €48,000 gross a year, plus meal vouchers and health insurance", duracao: "Full-time, in the office" },
  "verdes-ale-estagios": { titulo: "Traineeships with the Greens/EFA Group in the European Parliament (March to July 2027)", entidade: "Greens/EFA Group in the European Parliament (Brussels)", paraQuem: "Six profiles, including digital policy and Big Tech, EU digital law, oceans and fisheries, digital communication and events. No professional experience needed. You can choose up to two profiles, and you apply in English.", apoio: "€1,890 a month, with health and accident insurance", duracao: "5 months (1 March to 31 July 2027)" },
  "volt-envi-estagio": { titulo: "Environment policy traineeship (ENVI committee) with the Volt delegation in the European Parliament", entidade: "Volt Europa, European Parliament delegation (Brussels)", paraQuem: "Secondary school is enough; a degree is welcome but not required. English at C1 and an interest in European politics. You need to live in Brussels or be willing to move there.", apoio: "€1,856 gross a month", duracao: "5 months, from mid-February 2027" },
  "volt-itre-estagio": { titulo: "Digital and industry policy traineeship (ITRE committee) with the Volt delegation in the European Parliament", entidade: "Volt Europa, European Parliament delegation (Brussels)", paraQuem: "A background in economics, law or European policy and some first experience (at a consultancy, for example). Secondary school is enough. English at C1.", apoio: "€1,856 gross a month", duracao: "5 months, from mid-February 2027" },
  "asser-relacoes-externas": { titulo: "EU external relations internship at the T.M.C. Asser Institute", entidade: "T.M.C. Asser Institute (The Hague, Netherlands)", paraQuem: "Bachelor's or master's students, or graduates of less than a year. You must be able to live and work in the Netherlands (EU citizens). They ask for a writing sample in English.", apoio: "€456 gross a month", duracao: "6 months, part-time (3 days a week), from 1 February 2027" },
  "bce-governacao-informacao": { titulo: "Traineeship in the ECB Information Governance Division", entidade: "European Central Bank (Frankfurt)", paraQuem: "EU nationality. A degree in information science, computer science, archives, librarianship or business administration (or a postgraduate qualification in one of these). English at C1 and another EU language at B1.", apoio: "€1,170 a month, plus an accommodation allowance", duracao: "6 months, extendable up to 12" },
  "seae-berna": { titulo: "Paid traineeship at the EU Delegation to Switzerland and Liechtenstein", entidade: "European External Action Service (Bern)", paraQuem: "A bachelor's degree, preferably in political science, economics or law, and less than a year of professional experience. Very good German and English and good French. Apply by email with a Europass CV.", apoio: "Monthly grant; travel, visa, insurance and accommodation are at your own expense", duracao: "Up to 6 months, from April 2027" },
  "seae-genebra": { titulo: "Paid traineeships at the EU Delegation to the UN in Geneva", entidade: "European External Action Service (Geneva)", paraQuem: "A master's degree in international relations, European studies or a field linked to the section, and less than a year of professional experience. Excellent written English; French is a strong advantage. Seven sections, from human rights to health, communication and disarmament.", apoio: "Monthly grant; travel, visa, insurance and accommodation are at your own expense", duracao: "4 to 6 months, from March or April 2027" },
  "eba-regulacao-prudencial": { titulo: "Prudential regulation traineeship at the European Banking Authority (EBA)", entidade: "European Banking Authority (Paris)", paraQuem: "Nationality of an EU country, Iceland, Liechtenstein or Norway. A first degree completed less than 3 years ago, preferably in economics, econometrics, finance or mathematics. English at B2. Apply by email with a Europass CV.", apoio: "€2,096.82 a month", duracao: "6 months, extendable up to 18" },
  "eed-comunicacao": { titulo: "One-year communications traineeship at the European Endowment for Democracy", entidade: "European Endowment for Democracy (Brussels)", paraQuem: "A postgraduate degree in communication, international affairs or a related field and 1 to 2 years of communications experience. Near-native English. EU nationality or residence in the EU.", apoio: "Around €2,330 to €2,380 gross a month (the notice gives both figures)", duracao: "12 months, from mid-February 2027" },
  "strategic-perspectives-estagio": { titulo: "Industrial and energy policy internship at Strategic Perspectives", entidade: "Strategic Perspectives, think tank (Paris)", paraQuem: "Master's students in European affairs, public policy, energy, economics or related fields, as part of their degree. Excellent English. You must have the right to work in France.", apoio: "€1,250 a month, plus meal vouchers and help with commuting", duracao: "See the vacancy notice", quando: "Check the deadline on the official page before you apply" },
  "proxima-fusion-estagio": { titulo: "International policy internship at Proxima Fusion", entidade: "Proxima Fusion, fusion energy company (Munich)", paraQuem: "Students or recent graduates in European studies, political science, international relations, law, public policy or economics. A good grasp of EU decision-making and professional English. Based on site in Munich.", apoio: "See the vacancy notice", duracao: "See the vacancy notice", quando: "The vacancy notice gives no deadline: apply as soon as possible" },
  "seae-islandia": { titulo: "Paid traineeship at the EU Delegation to Iceland", entidade: "European External Action Service (Reykjavik)", paraQuem: "A bachelor's degree in international relations, EU affairs, political science, journalism, law or a related field, and less than a year of professional experience. Icelandic is a strong advantage. Apply by email with a Europass CV.", apoio: "Monthly grant; travel, visa, insurance and accommodation are at your own expense", duracao: "Up to 6 months: March to August 2027, or late July 2027 to January 2028" },
  "amazon-politicas-publicas": { titulo: "EU public policy internship at Amazon (starting in the first quarter of 2027)", entidade: "Amazon, EU Public Policy team (Brussels)", paraQuem: "Students in the final or penultimate year of a bachelor's or master's in public policy, political science or law. English at C1. Full-time.", apoio: "Paid internship, with relocation support", duracao: "6 to 12 months" },
  "fleishmanhillard-estagio": { titulo: "Financial services public affairs internship at FleishmanHillard", entidade: "FleishmanHillard, public affairs consultancy (Brussels)", paraQuem: "Master's students in political science, business or fields with a strong European focus, with an interest in economics and financial services. Excellent English.", apoio: "Paid internship", duracao: "6 months" },
  "disinfolab-estagio": { titulo: "Policy and advocacy internship on disinformation at EU DisinfoLab", entidade: "EU DisinfoLab (Brussels)", paraQuem: "Only for enrolled students, with an internship agreement signed by the university. You need to be in the office at least 3 days a week.", apoio: "Unpaid (under Belgian law)", duracao: "At least 5 months, in 2027" },
  "current-europe-estagio": { titulo: "Energy policy and research traineeship at currENT Europe", entidade: "currENT Europe, grid technology industry association (Brussels)", paraQuem: "Master's students or recent graduates, preferably in European affairs, political science, energy or economics. Professional English. You must be able to work in Belgium and live in Brussels; you can work from home 2 days a week.", apoio: "Paid traineeship (CIP contract)", duracao: "6 months, full-time, expected to start in January or February 2027" },
  "eurosif-estagio": { titulo: "Sustainable finance internship at Eurosif", entidade: "Eurosif, European Sustainable Investment Forum (Brussels)", paraQuem: "A bachelor's or master's degree in European studies, political science, finance, economics, business, journalism or communication. Fluent English; French is an advantage. You must have the right to work in Belgium.", apoio: "Paid internship (CIP contract), hybrid working", duracao: "6 months from 1 February 2027, extendable by another 6" },
  "cepol-estagios": { titulo: "Traineeships at CEPOL, the EU Agency for Law Enforcement Training (CEPOL/2026/INT/01)", entidade: "CEPOL (Budapest and Brussels)", paraQuem: "A completed degree (or relevant vocational training), English at B2 or above, and nationality of an EU country, a Schengen-associated country or a candidate country. In principle you must not have worked or trained at an EU institution or agency before. There are two places: planning in Budapest and external relations at the Brussels liaison office.", apoio: "Monthly grant of 25% of the basic salary of an AD 5, step 1 official", duracao: "6 months, starting no earlier than 1 March 2027" },
  "wri-financiamento-ue": { titulo: "EU funding and engagement internship at WRI Europe", entidade: "World Resources Institute Europe (The Hague, Netherlands)", paraQuem: "Students of international relations, European studies, environmental studies or related fields, preferably at master's level. You must be enrolled at a Dutch university or college for the whole internship.", apoio: "€700 a month, 32 hours a week, with some working from home", duracao: "6 months, from 15 March to September 2027" },
  "safe-estagio": { titulo: "EU affairs internship at Safe Food Advocacy Europe (SAFE)", entidade: "Safe Food Advocacy Europe (Brussels)", paraQuem: "Master's students, preferably in political science, law, economics or European studies, with an internship agreement from the university (ideally with a grant such as Erasmus+). Excellent English; French is an advantage.", apoio: "€400 a month", duracao: "6 months, from February 2027" },
  "entsoe-estagio-juridico": { titulo: "Energy law internship at ENTSO-E", entidade: "ENTSO-E, European Network of Transmission System Operators for Electricity (Brussels)", paraQuem: "Full-time law students, preferably focused on EU or energy law, with an internship agreement from the university and health insurance. EU citizenship or a residence permit. Excellent English.", apoio: "Up to €700 a month towards relocation costs", duracao: "At least 5 months" },
};

const ULTIMA_ATUALIZACAO = "2026-12-28";
