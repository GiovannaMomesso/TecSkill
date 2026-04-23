// src/data/MateriasData.ts

export const infoMaterias: Record<string, { titulo: string; desc: string; cor: string }> = {
  
  // --- VERMELHAS (TI / TECNOLOGIA) ---
  "ptic": {
    titulo: "PTIC - Projetos de Tecnologia da Informação e Comunicação",
    desc: "Essa matéria tem como objetivo mostrar como a tecnologia pode ser utilizada para resolver problemas reais da sociedade, desenvolvendo o pensamento crítico, a criatividade e a capacidade de analisar situações do dia a dia. O aluno aprende a identificar dificuldades em diferentes contextos e transformá-las em soluções tecnológicas, como aplicativos, sistemas ou plataformas digitais. Além disso, a disciplina também contribui para o desenvolvimento de habilidades como organização, planejamento e trabalho em equipe. Para estudar, é importante observar exemplos reais, como aplicativos e sites, tentando entender como funcionam e qual problema resolvem. Nos trabalhos, o ideal é começar apresentando um problema claro, propor uma solução bem estruturada e explicar como ela funcionaria na prática. A organização do conteúdo, o uso de exemplos e a clareza na explicação são essenciais para um bom resultado.",
    cor: "#e63946"
  },
  "pa": {
    titulo: "PA - Programação e Algoritmos",
    desc: "Essa matéria é considerada a base do curso, pois desenvolve o raciocínio lógico e ensina o aluno a criar soluções para problemas por meio da programação. Nela, o estudante aprende a pensar de forma estruturada, organizando ideias em etapas claras para construir algoritmos e códigos eficientes. Esse conhecimento é essencial para todas as outras disciplinas da área de tecnologia, já que permite entender como os sistemas funcionam por trás das interfaces. Para estudar, a melhor estratégia é praticar constantemente, resolvendo exercícios e desafios de lógica, começando pelos mais simples e evoluindo aos poucos. É importante tentar entender o problema antes de buscar a resposta, desenvolvendo o próprio raciocínio. Nos trabalhos, não basta apenas apresentar o código pronto: é fundamental explicar o passo a passo da solução, mostrando como o problema foi resolvido e demonstrando domínio do conteúdo.",
    cor: "#e63946"
  },
  "se-iot": {
    titulo: "Sistemas Embarcados (IoT)",
    desc: "Essa matéria aborda a integração entre software e hardware, permitindo a criação de sistemas que interagem diretamente com o mundo físico, como sensores, atuadores e dispositivos inteligentes. O aluno aprende como esses componentes funcionam em conjunto para coletar dados, processá-los e executar ações, sendo a base para tecnologias como automação residencial e dispositivos conectados. Além disso, a disciplina estimula o pensamento prático e a compreensão de como a tecnologia vai além do computador. Para estudar, é recomendado assistir a vídeos práticos, utilizar simuladores e explorar exemplos reais para entender como os componentes se conectam e funcionam juntos. Nos trabalhos, é importante demonstrar o funcionamento do sistema, mesmo que por meio de simulações, e explicar de forma clara o papel de cada parte, destacando como elas se integram para gerar o resultado final.",
    cor: "#e63946"
  },
  "banco-de-dados": {
    titulo: "Banco de Dados",
    desc: "Essa matéria tem como objetivo ensinar a organizar, armazenar e gerenciar informações de forma estruturada, sendo fundamental para o funcionamento de sistemas e aplicações. O aluno aprende conceitos essenciais como tabelas, registros, chaves primárias e estrangeiras, além dos relacionamentos entre os dados, entendendo como as informações se conectam dentro de um banco de dados. Esse conhecimento é muito importante para garantir que os dados sejam armazenados de forma correta, segura e eficiente. Para estudar, é essencial praticar comandos básicos de SQL, como consultas e inserção de dados, além de compreender bem a estrutura das tabelas e seus relacionamentos. Utilizar exemplos do dia a dia, como cadastro de alunos ou produtos, pode facilitar o aprendizado. Nos trabalhos, é importante criar bancos de dados bem organizados, com tabelas claras e coerentes, além de explicar como os dados se relacionam. A organização, a lógica e a clareza na explicação são fundamentais para um bom desempenho na matéria.",
    cor: "#e63946"
  },
  "programacao-web": {
    titulo: "Programação Web I e II",
    desc: "As matérias de Programação Web I e II trabalham juntas na formação do aluno para o desenvolvimento de sites completos. Em Programação Web I, o foco está nos fundamentos da criação de páginas na internet utilizando HTML e CSS, que são responsáveis pela estrutura e pelo estilo dos sites. O aluno aprende a organizar o conteúdo de uma página e deixá-la visualmente agradável e funcional, sendo o primeiro passo para construir interfaces digitais. Já em Programação Web II, o foco passa a ser a interatividade, utilizando JavaScript para criar funcionalidades que respondem às ações do usuário, como cliques e preenchimento de formulários, transformando páginas estáticas em sistemas mais dinâmicos.",
    cor: "#e63946"
  },
  "ds": {
    titulo: "DS - Desenvolvimento de Sistemas",
    desc: "Essa matéria tem como objetivo colocar em prática tudo o que foi aprendido ao longo do curso, geralmente por meio de projetos em grupo. O aluno desenvolve sistemas completos, aplicando conhecimentos de programação, banco de dados e planejamento, além de fortalecer habilidades como trabalho em equipe, comunicação e organização. É uma disciplina que simula situações reais do mercado, exigindo responsabilidade, colaboração e cumprimento de prazos.",
    cor: "#e63946"
  },
  "pam": {
    titulo: "PAM - Programação Mobile",
    desc: "As matérias de Programação de Aplicativos Mobile I e II são voltadas para o desenvolvimento de aplicativos para dispositivos móveis, como celulares e tablets. Em Mobile I, o aluno aprende os fundamentos, criando aplicativos simples e entendendo a estrutura básica, funcionamento e interface. Já em Mobile II, o foco é o aprofundamento, com melhorias na organização do código, implementação de mais funcionalidades e maior atenção à experiência do usuário, tornando os aplicativos mais completos e profissionais.",
    cor: "#e63946"
  },

  // --- AMARELAS (ADMINISTRAÇÃO E GESTÃO) ---
  "afo": {
    titulo: "AFO - Adm. Financeira e Orçamentária",
    desc: "Estuda a gestão dos recursos financeiros de uma empresa, garantindo o equilíbrio entre receitas e despesas. Inclui o planejamento orçamentário, controle de custos, análise de investimentos, fluxo de caixa e lucratividade. O foco é manter a saúde financeira da organização e apoiar decisões estratégicas. Essa área é essencial para evitar prejuízos e melhorar a eficiência no uso do dinheiro da empresa.",
    cor: "#fee440"
  },
  "aps": {
    titulo: "APS - Adm. da Produção e Serviços",
    desc: "Trata da organização e gestão dos processos de produção de bens e prestação de serviços. Envolve planejamento, controle de qualidade, produtividade, logística interna e melhoria contínua dos processos. O objetivo é aumentar a eficiência, reduzir desperdícios e garantir a satisfação do cliente. Essa disciplina é importante tanto para indústrias quanto para empresas de serviços.",
    cor: "#fee440"
  },
  "arh": {
    titulo: "ARH - Adm. de Recursos Humanos",
    desc: "Foca na gestão das pessoas dentro das organizações, considerando que os colaboradores são um dos principais recursos da empresa. Abrange recrutamento, seleção, treinamento, desenvolvimento, avaliação de desempenho e motivação. Também trata de clima organizacional e relações trabalhistas. O objetivo é melhorar o desempenho dos funcionários e promover um ambiente de trabalho saudável e produtivo. ",
    cor: "#fee440"
  },
  "eem": {
    titulo: "EEM - Estudos de Economia e Mercado",
    desc: "Apresenta conceitos fundamentais de economia, como oferta e demanda, inflação, juros e políticas econômicas. Também analisa o funcionamento dos mercados e o comportamento das empresas em diferentes cenários econômicos. No comércio internacional, aborda importação, exportação e globalização. Essa disciplina ajuda o aluno a entender como a economia global influencia diretamente os negócios.",
    cor: "#fee440"
  },
  "eco": {
    titulo: "ECO - Ética e Cidadania Organizacional",
    desc: "Estuda os princípios éticos aplicados ao ambiente corporativo, como responsabilidade, transparência e respeito. Também aborda responsabilidade social e sustentabilidade, mostrando o papel das empresas na sociedade. A disciplina incentiva o comportamento profissional adequado e consciente. O objetivo é formar profissionais éticos e comprometidos com valores sociais.",
    cor: "#fee440"
  },
  "ple": {
    titulo: "PLE - Processos Logísticos",
    desc: "Gestão do fluxo de produtos e estoques. Foca em transporte e distribuição eficiente para reduzir custos e prazos.",
    cor: "#fee440"
  },
  "tia": {
    titulo: "TIA - TI em Administração",
    desc: "Uso de softwares e sistemas digitais para organizar informações e otimizar a tomada de decisão empresarial.",
    cor: "#fee440"
  },
  "pe": {
    titulo: "PE - Planejamento Empresarial",
    desc: "Criação de estratégias e metas de longo prazo, analisando riscos e oportunidades no mercado.",
    cor: "#fee440"
  },
  "pordp": {
    titulo: "PORDP - Rotinas de Depto. Pessoal",
    desc: "Processos administrativos e legais de funcionários: folha de pagamento, benefícios e legislação trabalhista.",
    cor: "#fee440"
  },
  "cpoc": {
    titulo: "CPOC - Custos e Operações Contábeis",
    desc: "Análise financeira focada em custos de produção e interpretação de relatórios contábeis estratégicos.",
    cor: "#fee440"
  },
  "pora": {
    titulo: "PORA - Rotinas Administrativas",
    desc: "Organização de fluxos de trabalho, gestão de documentos e apoio administrativo para aumentar a produtividade.",
    cor: "#fee440"
  },

  // --- AZUIS (DESIGN DE INTERIORES) ---
  "cpdi": {
    titulo: "CPDI - Composição de Interiores",
    desc: "Organização visual do espaço: harmonia entre cores, texturas e mobiliário para criar ambientes funcionais.",
    cor: "#00b4d8"
  },
  "ergo": {
    titulo: "ERGO - Ergonomia Aplicada",
    desc: "Estuda a relação humano-ambiente visando conforto, segurança e acessibilidade física e psicológica.",
    cor: "#00b4d8"
  },
  "eamrd": {
    titulo: "EAMRD - Estudo de Materiais",
    desc: "Análise de revestimentos, madeiras, metais e vidros, considerando durabilidade, estética e aplicação correta.",
    cor: "#00b4d8"
  },
  "pee": {
    titulo: "PEE - Espaços Efêmeros",
    desc: "Desenvolvimento de projetos temporários como stands e eventos, com foco em impacto visual e montagem rápida.",
    cor: "#00b4d8"
  },
  "ptic-design": {
    titulo: "PTIC - Tecnologia no Design",
    desc: "Uso de ferramentas digitais e softwares de modelagem para precisão e visualização profissional de projetos.",
    cor: "#00b4d8"
  },
  "evad": {
    titulo: "EVAD - Expressões Visuais",
    desc: "Desenho manual, perspectiva e luz e sombra. Base fundamental para a representação gráfica de ideias.",
    cor: "#00b4d8"
  },
  "caapi": {
    titulo: "CAAPI - Conforto Ambiental",
    desc: "Estudo de iluminação, acústica e temperatura para criar ambientes saudáveis e eficientes.",
    cor: "#00b4d8"
  },
  "pir": {
    titulo: "PIR - Projetos Residenciais",
    desc: "Design personalizado para lares, unindo as necessidades dos moradores à estética e funcionalidade doméstica.",
    cor: "#00b4d8"
  },
  "rdpi": {
    titulo: "RDPI - Representação Digital",
    desc: "Modelagem 2D/3D e renderização realista para apresentações de projetos de alto nível.",
    cor: "#00b4d8"
  },
  "rtm": {
    titulo: "RTM - Repr. Técnica do Mobiliário",
    desc: "Detalhamento técnico para fabricação de móveis, incluindo medidas, materiais e estrutura.",
    cor: "#00b4d8"
  },
  "pic": {
    titulo: "PIC - Projetos Comerciais",
    desc: "Design focado em lojas e escritórios, unindo identidade visual, marketing e fluxo de circulação.",
    cor: "#00b4d8"
  },
  "tpi": {
    titulo: "TPI - Tendências em Interiores",
    desc: "Análise de novos estilos e comportamentos de mercado para criar projetos inovadores e atuais.",
    cor: "#00b4d8"
  },
  "cprt": {
    titulo: "CPRT - Conduta Profissional",
    desc: "Ética, postura e relacionamento com clientes e equipes no mercado de Design de Interiores.",
    cor: "#00b4d8"
  }
};