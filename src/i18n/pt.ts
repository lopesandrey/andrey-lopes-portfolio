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
    'Defini o tema {theme} a partir da preferência de esquema de cores do seu navegador, claro, a menos que ele peça escuro.',
  'adapt.tier':
    'Escolhi a versão {tier} da cena 3D com base no tamanho da tela, no tipo de entrada e em pistas do dispositivo.',
  'adapt.motion': 'Reduzi as animações porque o seu navegador pediu menos movimento.',
  'adapt.greeting': 'Cumprimentei {company} pelo nome porque o link que você seguiu incluía isso.',
  'adapt.referrer':
    'Percebi que você chegou de {host}, o site que o seu navegador disse ter apontado para cá.',
}
