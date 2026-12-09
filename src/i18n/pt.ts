import type { MessageKey } from './en'

// Portuguese UI strings. Portuguese prose is allowed only here, in the string
// values below, in content/about-andrey.pt.md and in the corpus generated from it
// (plus the `Português` autonym in en.ts).
export const pt: Record<MessageKey, string> = {
  'intro.greetingCompany':
    'Olá, {company}.',
  'intro.role':
    'Engenheiro front-end com 7 anos de experiência em React e TypeScript, construindo interfaces complexas.',
  'intro.privacy': 'Esses sinais são lidos no seu navegador. Só as perguntas que você digita no assistente são enviadas a um servidor.',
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
  'resume.download': 'Baixar currículo (PDF)',
  'graph.title':
    'O grafo de conhecimento',
  'graph.explain':
    'Empresas, projetos, tecnologias e hobbies, e como se conectam. O Claude usa o grafo para perguntas sobre relações, como um hobby que virou projeto. Depois de uma resposta, os conceitos usados ficam em destaque.',
  'graph.pick': 'Escolha um conceito',
  'graph.svgLabel':
    'Diagrama da carreira, dos projetos e dos interesses do Andrey e de como se conectam',
  'rel.workedAt':
    'trabalhou na',
  'rel.buildsWith':
    'desenvolve com',
  'rel.uses':
    'usa',
  'rel.enjoys':
    'curte',
  'rel.hadProject':
    'teve o projeto',
  'rel.needed':
    'precisou de um',
  'rel.adopted':
    'adotou',
  'rel.connectsTo':
    'se conecta a',
  'rel.ledTo':
    'virou',
  'rel.builtWith':
    'é feito com',
  'rel.includes':
    'inclui',
  'graph.legend': 'Legenda',
  'graph.kind.person': 'Andrey',
  'graph.kind.company': 'Empresa',
  'graph.kind.project': 'Projeto',
  'graph.kind.tech': 'Tecnologia',
  'graph.kind.hobby': 'Hobby',
  'graph.hint3d':
    'Arraste para girar o grafo. Clique numa forma, ou escolha um conceito abaixo, para ver as conexões.',
  'graph.relations': 'Conexões',
  'graph.notes': 'Notas que o mencionam',
  'graph.hint':
    'Escolha um conceito para ver as conexões e as notas que o mencionam.',
  'footer.note':
    'Andrey Lopes, 2026.',
  'theme.dark': 'Modo escuro',
  'hero.cta2':
    'Pergunte sobre mim',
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
  'nav.labs':
    'Como funciona',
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
    'Trabalhei na gestão de usuários, no controle de tempo de trabalho e na área administrativa. Implementei controle de acesso por perfil no front-end e no back-end, com novos perfis de administrador, e refiz a tela de ordens de compra e o menu da conta com foco em acessibilidade. Criei endpoints OpenAPI com testes de integração, numa base com mais de 130 arquivos de teste. Configurei o Sentry do zero, reduzi a complexidade apontada pelo SonarQube e construí um servidor MCP que revisa código conforme os padrões do time. O time montou um pipeline de IA da análise da tarefa até a revisão e o build; minha parte foram as skills e os fluxos do Claude Code.',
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
  'ask.title':
    'Pergunte sobre meu trabalho',
  'ask.lead':
    'O Claude responde a partir de notas sobre minha carreira, meus projetos e meus interesses, e cita as notas que usou. Pergunte em português ou inglês.',
  'ask.label':
    'Sua pergunta sobre o Andrey',
  'ask.placeholder':
    'Por exemplo: ele já fez gráficos ou dashboards?',
  'ask.submit':
    'Perguntar',
  'ask.suggestions':
    'Perguntas sugeridas',
  'ask.suggest1':
    'O que ele já construiu do zero?',
  'ask.suggest2':
    'Ele já trabalhou com back-end?',
  'ask.suggest3':
    'Como ele usa IA no trabalho?',
  'ask.suggest4':
    'Como um hobby virou projeto?',
  'ask.loading':
    'O Claude está buscando a resposta.',
  'ask.reading':
    'Lendo a pergunta',
  'ask.writing':
    'Conferindo o que encontrou',
  'ask.sources':
    'Fontes',
  'ask.citeLabel':
    'Fonte {n}',
  'ask.trace':
    'Como esta resposta foi montada',
  'ask.step.search':
    'Buscou nas notas por "{query}": {count} encontradas',
  'ask.step.note':
    'Leu a nota "{title}"',
  'ask.step.graph':
    'Seguiu o grafo a partir de {concept}: {count} conexões',
  'ask.meta':
    'Modelo: {model}. A resposta pode conter erros; as fontes são a referência.',
  'ask.offline':
    'O assistente está fora do ar no momento.',
  'ask.fallbackTitle':
    'Estas notas têm as palavras da sua pergunta:',
  'ask.limited':
    'Muitas perguntas em pouco tempo. Tente de novo em alguns minutos.',
  'ask.invalid':
    'Não foi possível enviar a pergunta. Use até 300 caracteres.',
  'ask.refused':
    'O assistente recusou essa pergunta. Pergunte sobre meu trabalho, meus projetos ou meus interesses.',
  'ask.failed':
    'Algo deu errado ao responder. Tente de novo.',
  'how.title':
    'Como o assistente funciona',
  'how.lead':
    'O campo de pergunta no topo é um pequeno sistema de RAG rodando com um modelo de verdade.',
  'how.step1':
    'Sua pergunta vai para uma função no servidor que chama o Claude Haiku 5.5. A chave da API fica no servidor, e cada visitante tem um limite de perguntas.',
  'how.step2':
    'O Claude busca em {count} notas sobre mim e em um grafo de conhecimento com três ferramentas somente leitura, e troca as palavras da busca quando a primeira tentativa falha.',
  'how.step3':
    'Ele responde só com o que encontrou e cita cada nota. Quando as notas não cobrem algo, ele avisa.',
  'graph.hintHits':
    'Em destaque: os conceitos por trás da última resposta. Escolha um para ver as conexões.',
  'rel.built':
    'construiu',
  'rel.usedTech':
    'usava',
}
