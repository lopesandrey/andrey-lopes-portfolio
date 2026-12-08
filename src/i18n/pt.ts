import type { MessageKey } from './en'

// The only file where Portuguese prose is allowed (plus the `Português` autonym
// in en.ts), and only in the string values below.
export const pt: Record<MessageKey, string> = {
  'intro.greetingCompany':
    'Olá, {company}.',
  'intro.role':
    'Engenheiro front-end com 7 anos de experiência em aplicações React e TypeScript para clientes corporativos da América do Norte.',
  'intro.privacy': 'O código desta página não envia nada sobre você para lugar nenhum.',
  'intro.captionsTitle': 'O que o seu navegador me contou',
  'lang.toggleLabel': 'Idioma',
  'lang.en': 'English',
  'lang.pt': 'Português',
  'adapt.locale':
    'Escolhi o idioma a partir da lista de idiomas do seu navegador, com inglês como padrão.',
  'adapt.theme':
    'Defini o tema {theme} a partir da preferência de esquema de cores do seu navegador, claro, a menos que ele peça escuro. O botão acima sobrescreve essa escolha.',
  'adapt.tier':
    'Classifiquei seu dispositivo como {tier} pelo tamanho da tela, tipo de entrada e dicas do aparelho.',
  'adapt.motion': 'Reduzi as animações porque o seu navegador pediu menos movimento.',
  'adapt.greeting': 'Cumprimentei {company} pelo nome porque o link que você seguiu incluía isso.',
  'adapt.referrer':
    'Percebi que você chegou de {host}, o site que o seu navegador disse ter apontado para cá.',
  'hero.cta': 'Ver meus trabalhos',
  'lenses.title':
    'Laboratório',
  'lenses.intro':
    'Demos pequenas de técnicas de IA sobre 14 notas da documentação do React Router. Rodam no seu navegador.',
  'lens.rag.name': 'RAG',
  'lens.rag.desc':
    'Encontra os trechos mais relevantes para uma pergunta e entrega a um modelo de linguagem como contexto.',
  'lens.graph.name': 'GraphRAG',
  'lens.graph.desc':
    'Transforma os dados em entidades e relações, para que as respostas sigam conexões e não só palavras parecidas.',
  'lens.mcp.name': 'Servidor MCP',
  'lens.mcp.desc':
    'Expõe os mesmos dados como ferramentas que um assistente com suporte a MCP pode chamar. Somente leitura; por enquanto roda no navegador.',
  'lens.ft.name': 'Fine-tuning',
  'lens.ft.desc':
    'Treina um modelo aberto pequeno com os dados e mostra uma avaliação honesta de antes e depois.',
  'status.live': 'Funciona no seu navegador agora',
  'status.next': 'Planejado para a próxima etapa',
  'explain.title': 'O que você está vendo',
  'rag.title': 'RAG: buscar antes de responder',
  'rag.explain':
    'A sua pergunta vira números e é comparada com 14 notas curtas sobre o React Router. As notas mais próximas aparecem ordenadas abaixo. Em um sistema RAG completo, as melhores notas são coladas no prompt de um modelo de linguagem, que responde usando-as. Esta demo roda inteira no seu navegador com pontuação clássica por palavras (TF-IDF), que não reconhece sinônimos; a próxima versão troca isso por embeddings neurais.',
  'rag.label': 'Pergunte sobre o React Router',
  'rag.placeholder': 'Por exemplo: how do I load data before a page renders?',
  'rag.examples': 'Experimente:',
  'rag.corpusNote': 'As notas estão em inglês, então as perguntas funcionam melhor em inglês.',
  'rag.results': 'Melhores resultados',
  'rag.score': 'similaridade {score}',
  'rag.matched': 'termos: {terms}',
  'rag.none': 'Nenhuma nota tem uma palavra relevante em comum com essa pergunta. Tente outras palavras.',
  'rag.empty': 'Digite uma pergunta ou escolha um exemplo.',
  'rag.promptSummary': 'Mostrar o prompt que um modelo de linguagem receberia',
  'rag.promptIntro': 'Responda à pergunta usando apenas estas notas.',
  'graph.title': 'GraphRAG: seguir as conexões',
  'graph.explain':
    'As mesmas notas, lidas como um grafo. Os conceitos são nós e as relações são ligações. Escolha um conceito para ver com o que ele se conecta e quais notas o mencionam. Um grafo responde perguntas como "o que é afetado quando isto muda?" seguindo as ligações, algo que a busca por similaridade sozinha não faz. Este grafo foi montado à mão a partir das 14 notas; a próxima versão é extraída automaticamente por um modelo de linguagem.',
  'graph.pick': 'Escolha um conceito',
  'graph.svgLabel': 'Diagrama dos conceitos do React Router e de como eles se relacionam',
  'graph.relations': 'Conexões',
  'graph.notes': 'Notas que o mencionam',
  'graph.hint': 'Selecione um conceito para ver as conexões.',
  'rel.defines': 'define',
  'rel.runs': 'executa',
  'rel.renders': 'renderiza',
  'rel.exposes': 'expõe',
  'rel.guardedBy': 'é protegida por',
  'rel.loadsVia': 'pode carregar via',
  'rel.submitsTo': 'envia para',
  'rel.triggers': 'dispara',
  'rel.reruns': 'reexecuta',
  'rel.navigatesTo': 'navega para',
  'rel.tracks': 'acompanha',
  'footer.note':
    'Andrey Lopes, 2026.',
  'theme.dark': 'Modo escuro',
  'mcp.title': 'MCP: deixe qualquer assistente usar os dados',
  'mcp.explain':
    'MCP (Model Context Protocol) é um padrão para um assistente de IA chamar ferramentas. Este é um handler MCP de verdade, somente leitura, com três ferramentas sobre as mesmas notas e o mesmo grafo. Escolha uma requisição, edite se quiser e envie: você vê o JSON exato que um assistente enviaria e receberia. Por enquanto roda no seu navegador; o plano é servir o mesmo handler como um servidor remoto público, com limite de uso.',
  'mcp.templates': 'Exemplos de requisição',
  'mcp.request': 'Requisição (JSON-RPC)',
  'mcp.send': 'Enviar requisição',
  'mcp.response': 'Resposta',
  'mcp.waiting': 'Clique em "Enviar requisição" para ver a resposta.',
  'status.preview': 'Prévia com números de exemplo',
  'ft.title': 'Fine-tuning: medir antes de afirmar',
  'ft.explain':
    'Fine-tuning ensina novos hábitos a um modelo aberto pequeno treinando-o com os seus dados. O que importa é a avaliação: fazer ao modelo perguntas que ele nunca viu no treino, antes e depois, e comparar. Aqui as perguntas são sobre o React Router, e se mede com que frequência a resposta está certa e com que frequência o modelo inventa uma API que não existe.',
  'ft.step1.title': '1. Separar os dados',
  'ft.step1.body': 'Pares de pergunta e resposta feitos a partir das notas; uma parte fica reservada e nunca é usada no treino.',
  'ft.step2.title': '2. Treinar com LoRA',
  'ft.step2.body': 'Um adaptador pequeno é treinado sobre um modelo aberto pequeno, o que é barato e não altera o modelo base.',
  'ft.step3.title': '3. Comparar nas perguntas reservadas',
  'ft.step3.body': 'O modelo base e o modelo ajustado respondem às mesmas perguntas inéditas e são pontuados do mesmo jeito.',
  'ft.illustrative':
    'Apenas layout ilustrativo. Estes números são provisórios, não um resultado medido: nenhum modelo foi treinado ainda. A execução real está planejada e vai substituí-los.',
  'ft.resultsTitle': 'Modelo base vs modelo ajustado',
  'ft.metric.correct': 'Respondeu corretamente',
  'ft.metric.invented': 'Inventou uma API inexistente',
  'ft.higherBetter': 'maior é melhor',
  'ft.lowerBetter': 'menor é melhor',
  'ft.base': 'Base',
  'ft.tuned': 'Ajustado',
  'ft.honesty':
    'Um conjunto reservado pequeno dá números aproximados, não uma prova. A página real vai informar o número de perguntas, o modelo, o custo do treino e também as falhas.',
  'hero.cta2': 'Testar o laboratório',
  'skills.title': 'Habilidades',
  'skills.frontend': 'Front-end',
  'skills.backend': 'Back-end',
  'skills.quality': 'Qualidade e operação',
  'skills.ai': 'Engenharia de IA',
  'contact.title':
    'Vamos conversar',
  'contact.body':
    'Estou buscando uma vaga de engenheiro front-end ou full-stack sênior. Moro em Poços de Caldas, MG, e trabalho remoto.',
  'nav.label': 'Seções',
  'nav.labs': 'Laboratório',
  'nav.contact': 'Contato',
  'intro.greetingEyebrow':
    'Engenheiro front-end',
  'about.title':
    'Engenheiro front-end para aplicações corporativas complexas',
  'about.p1':
    'Engenheiro front-end com 7 anos de experiência, principalmente em aplicações corporativas para clientes da América do Norte, com React e TypeScript, e com Node.js no back-end no projeto mais recente.',
  'about.p2':
    'Os sistemas em que trabalho têm muita regra de negócio: fluxos de aprovação, permissões por perfil e telas que apresentam um grande volume de dados ao mesmo tempo. Meu foco são componentes que dão conta dessa complexidade e continuam fáceis de manter. Isso inclui visualização de dados: quando nenhuma biblioteca de gráficos atendia ao comportamento exigido, construí um gráfico de Gantt do zero.',
  'about.p3':
    'Em três projetos defini arquitetura, estrutura e bibliotecas, em dois deles com o líder técnico e em um de forma independente. Uso agentes de IA para programar no dia a dia e ajudei a integrá-los ao processo de entrega de um time.',
  'about.note':
    'Os projetos de clientes são confidenciais, então aparecem sem nomes.',
  'about.venturus.period':
    'mar 2020 a nov 2026',
  'about.venturus.role':
    'Analista de Desenvolvimento, Venturus',
  'about.ch1.title':
    'Plataforma de fornecedores e contratos, empresa de tecnologia de grande porte',
  'about.ch1.period':
    'dez 2025 a nov 2026',
  'about.ch1.body':
    'Trabalhei na gestão de usuários, no controle de tempo de trabalho e na área administrativa. Implementei controle de acesso por perfil no front-end e no back-end, com novos perfis de administrador, e refiz a tela de ordens de compra e o menu da conta com foco em acessibilidade. Criei endpoints OpenAPI com testes de integração, numa base com mais de 130 arquivos de teste. Configurei o Sentry do zero, reduzi a complexidade apontada pelo SonarQube e construí um servidor MCP que revisa código conforme os padrões do time. O time montou um pipeline de IA da análise da tarefa até a revisão e o build, e entregou cerca de 700% mais que no ano anterior; minha parte foram as skills e os fluxos do Claude Code.',
  'about.ch2.title':
    'Gestão de estações de fábrica',
  'about.ch2.period':
    '2025',
  'about.ch2.body':
    'Front-end para gerenciar estações de fábrica: o que cada estação precisa para montar um produto, com as listas de materiais (BOM) e seus itens.',
  'about.ch3.title':
    'Aplicação de pesquisa de ações e opções',
  'about.ch3.period':
    '2025, alguns meses',
  'about.ch3.body':
    'Construí o front-end inteiro sozinho, a partir de um repositório vazio, e escolhi arquitetura, estrutura e bibliotecas: React, Zustand, React Query, React Hook Form, Yup, Chakra UI e React Router.',
  'about.ch4.title':
    'Sistema de orçamento com fluxos de aprovação',
  'about.ch4.period':
    '2022 a 2024',
  'about.ch4.body':
    'Fui quem mais contribuiu no front-end, escolhi a arquitetura com o líder técnico e construí os fluxos de aprovação. Construí um gráfico de Gantt do zero, porque nenhuma biblioteca de gráficos atendia à visão de planejamento que o sistema exigia. As rotas ficavam em arquivos enormes, sem módulos, sem separação por perfil e com loops desnecessários. Separei tudo, e o tempo de carregamento caiu cerca de 50%.',
  'about.mb.period':
    'ago 2019 a fev 2020',
  'about.mb.role':
    'Desenvolvedor Web Front-end, MB Labs',
  'about.mb.body':
    'Primeiro trabalho na área: front-end em Angular 8 e TypeScript sobre um back-end .NET.',
  'nav.about':
    'Sobre',
  'nav.project':
    'Projetos',
  'about.ch5.title':
    'Planejamento orçamentário',
  'about.ch5.period':
    '2023',
  'about.ch5.body':
    'Defini a arquitetura com o líder técnico, migrei o projeto para Vite e Vitest, atualizei o Ant Design e entreguei painéis em Tableau para análise de orçamento.',
  'chart.title':
    'Linha do tempo da carreira, 2019 a 2026',
  'chart.mb':
    'MB Labs',
  'chart.venturus':
    'Venturus',
  'chart.planning':
    'Planejamento orçamentário',
  'chart.budgeting':
    'Sistema de orçamento',
  'chart.supplier':
    'Plataforma de fornecedores e contratos',
  'glance.title':
    'Em resumo',
  'glance.role':
    'Cargo',
  'glance.roleValue':
    'Engenheiro front-end, React e TypeScript',
  'glance.exp':
    'Experiência',
  'glance.expValue':
    '7 anos, clientes corporativos da América do Norte',
  'glance.focus':
    'Foco',
  'glance.focusValue':
    'Interfaces com regra de negócio complexa, telas com muitos dados, arquitetura',
  'glance.location':
    'Local',
  'glance.locationValue':
    'Brasil, remoto',
  'glance.status':
    'Situação',
  'glance.statusValue':
    'Aberto a vagas sênior de front-end e full-stack',
  'intro.adaptSummary':
    'Como esta página se adaptou ao seu navegador',
  'projects.title':
    'Projetos pessoais',
  'projects.lead':
    'Feitos no meu tempo livre. O código é público.',
  'projects.link':
    'Ver no GitHub',
  'project.b3':
    'Análise de ações brasileiras: pontuação, padrões de candle, scanner do IBOV e backtesting das recomendações passadas, com o Claude explicando cada sinal.',
  'project.brsetups':
    'Plataforma para compartilhar setups de automobilismo virtual, com contas de usuário e armazenamento de arquivos.',
  'project.invoice':
    'Bot de Telegram que me lembra de emitir a nota, gera o PDF e envia por e-mail depois que eu aprovo uma prévia.',
  'project.story':
    'CLI que escreve stories do Storybook para componentes React usando um LLM local.',
  'intro.photoAlt':
    'Foto de Andrey Lopes',
  'about.ch6.title':
    'Análise de dados acústicos',
  'about.ch6.period':
    '2020 a 2022',
  'about.ch6.body':
    'Reescrevi em React um sistema desktop feito em Java e JavaFX.',
  'chart.stations':
    'Gestão de estações de fábrica',
  'chart.research':
    'Pesquisa de ações e opções',
  'chart.acoustic':
    'Análise de dados acústicos',
}
