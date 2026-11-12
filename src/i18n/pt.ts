import type { MessageKey } from './en'

// The only file where Portuguese prose is allowed (plus the `Português` autonym
// in en.ts), and only in the string values below.
export const pt: Record<MessageKey, string> = {
  'intro.greetingCompany': 'Olá, {company}. Obrigado pela visita.',
  'intro.greetingGeneric': 'Olá. Obrigado pela visita.',
  'intro.role':
    'Engenheiro full-stack com foco em front-end, trabalhando com React e TypeScript e aprendendo engenharia de IA em público.',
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
    'Classifiquei o seu dispositivo como {tier} pelo tamanho da tela, pelo tipo de entrada e por pistas do dispositivo; uma cena 3D, planejada para a próxima etapa, usará isso para decidir quanto desenhar.',
  'adapt.motion': 'Reduzi as animações porque o seu navegador pediu menos movimento.',
  'adapt.greeting': 'Cumprimentei {company} pelo nome porque o link que você seguiu incluía isso.',
  'adapt.referrer':
    'Percebi que você chegou de {host}, o site que o seu navegador disse ter apontado para cá.',
  'hero.cta': 'Explorar as demos',
  'lenses.title': 'Um conjunto de dados, quatro lentes',
  'lenses.intro':
    'Todas as demos usam os mesmos dados públicos, a documentação do React Router, para você comparar como cada técnica enxerga o mesmo conteúdo. Cada cartão diz o que é e se já funciona.',
  'lens.rag.name': 'RAG',
  'lens.rag.desc':
    'Encontra os trechos mais relevantes para uma pergunta e entrega a um modelo de linguagem como contexto.',
  'lens.graph.name': 'GraphRAG',
  'lens.graph.desc':
    'Transforma os dados em entidades e relações, para que as respostas sigam conexões e não só palavras parecidas.',
  'lens.mcp.name': 'Servidor MCP',
  'lens.mcp.desc':
    'Expõe os mesmos dados como ferramentas que qualquer assistente com suporte a MCP pode chamar, em um servidor somente leitura e com limite de uso.',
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
    'Construído em público, uma demo de cada vez. Planejado para a próxima etapa: o handler MCP como servidor remoto público, o treino real de fine-tuning e uma estação com Claude.',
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
}
