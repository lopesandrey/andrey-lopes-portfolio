import { describe, expect, it } from 'vitest'
import enHtml from '../index.html?raw'
import ptHtml from '../pt/index.html?raw'

function parse(html: string): Document {
  return new DOMParser().parseFromString(html, 'text/html')
}

const attr = (doc: Document, selector: string, name: string) => doc.querySelector(selector)?.getAttribute(name)

const hreflangs = (doc: Document) =>
  Object.fromEntries(
    [...doc.querySelectorAll('link[rel="alternate"][hreflang]')].map((link) => [
      link.getAttribute('hreflang'),
      link.getAttribute('href'),
    ]),
  )

const jsonLd = (doc: Document): { '@graph': { '@type': string; [key: string]: unknown }[] } => {
  const script = doc.querySelector('script[type="application/ld+json"]')
  return JSON.parse(script?.textContent ?? '') as ReturnType<typeof jsonLd>
}

const pages = [
  {
    name: 'index.html',
    html: enHtml,
    lang: 'en',
    canonical: 'https://andreylopes.com/',
    ogLocale: 'en_US',
    ogAlternate: 'pt_BR',
    ogImage: 'https://andreylopes.com/og.png',
    title: 'Andrey Lopes, Front-end Engineer',
    jobTitle: 'Front-end Engineer',
  },
  {
    name: 'pt/index.html',
    html: ptHtml,
    lang: 'pt-BR',
    canonical: 'https://andreylopes.com/pt/',
    ogLocale: 'pt_BR',
    ogAlternate: 'en_US',
    ogImage: 'https://andreylopes.com/og-pt.png',
    title: 'Andrey Lopes, Engenheiro Front-end',
    jobTitle: 'Engenheiro Front-end',
  },
]

describe.each(pages)('$name', (page) => {
  const doc = parse(page.html)

  it('declares its language, title and canonical URL', () => {
    expect(doc.documentElement.lang).toBe(page.lang)
    expect(doc.title).toBe(page.title)
    expect(attr(doc, 'link[rel="canonical"]', 'href')).toBe(page.canonical)
    expect(attr(doc, 'meta[property="og:url"]', 'content')).toBe(page.canonical)
  })

  it('links both language versions with hreflang and an x-default', () => {
    expect(hreflangs(doc)).toEqual({
      en: 'https://andreylopes.com/',
      'pt-BR': 'https://andreylopes.com/pt/',
      'x-default': 'https://andreylopes.com/',
    })
  })

  it('sets the Open Graph locale, image and the matching Twitter image', () => {
    expect(attr(doc, 'meta[property="og:locale"]', 'content')).toBe(page.ogLocale)
    expect(attr(doc, 'meta[property="og:locale:alternate"]', 'content')).toBe(page.ogAlternate)
    expect(attr(doc, 'meta[property="og:image"]', 'content')).toBe(page.ogImage)
    expect(attr(doc, 'meta[name="twitter:image"]', 'content')).toBe(page.ogImage)
    expect(attr(doc, 'meta[property="og:title"]', 'content')).toBe(page.title)
  })

  it('carries a JSON-LD Person that parses', () => {
    const person = jsonLd(doc)['@graph'].find((node) => node['@type'] === 'Person')
    expect(person?.name).toBe('Andrey Lopes')
    expect(person?.jobTitle).toBe(page.jobTitle)
  })

  it('has a static fallback with a heading, a paragraph and the three contact links', () => {
    const root = doc.querySelector('#root')
    expect(root?.querySelectorAll('h1')).toHaveLength(1)
    expect(root?.querySelector('p')).not.toBeNull()
    expect([...(root?.querySelectorAll('a') ?? [])].map((a) => a.getAttribute('href'))).toEqual([
      'https://www.linkedin.com/in/lopes-andrey/',
      'https://github.com/lopesandrey',
      'mailto:lopesandrey199@gmail.com',
    ])
  })

  it('loads the app as an external module and nothing inline', () => {
    const scripts = [...doc.querySelectorAll('script')].filter((s) => s.type !== 'application/ld+json')
    expect(scripts.map((s) => s.getAttribute('src'))).toEqual(['/src/main.tsx'])
  })
})

describe('the Portuguese page', () => {
  it('marks the Person and the site as Portuguese', () => {
    const graph = jsonLd(parse(ptHtml))['@graph']
    expect(graph.every((node) => node.inLanguage === 'pt-BR')).toBe(true)
  })
})
