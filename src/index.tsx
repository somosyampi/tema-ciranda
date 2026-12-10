import type { Model } from '@yampi/storefront-core/model'
import { renderToReadableStream } from 'react-dom/server'
import fonts from '../styles/fonts.css'
import theme from '../styles/theme.css'
import { Page, PageSections } from './page'

// O CSS vai embutido em toda página: sai sem os comentários e os espaços, que só servem a quem o edita.
// ponytail: troca por regex, segura porque o CSS do tema não tem { } ; , nem espaço duplo dentro de texto; um minificador de verdade, se tiver.
const css = (fonts + theme)
  .replace(/\/\*[^*]*\*+(?:[^/*][^*]*\*+)*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/ ?([{};,]) ?/g, '$1')

const FILES: Record<string, string> = { Mulish: 'mulish-latin', Fredoka: 'fredoka-latin', 'Baloo 2': 'baloo-2-latin' }

// Só a fonte do texto, que aparece em toda página: pré-carregar as duas disputaria banda com a foto principal.
function preload(settings: Model['settings']) {
  const family = Object.keys(FILES).find((name) => String(settings.font_body ?? 'Mulish').includes(name))
  return family ? `</_yampi/tema/fonts/${FILES[family]}.woff2>; rel=preload; as=font; type="font/woff2"; crossorigin` : null
}

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url)
    if (pathname === '/assets/theme.css') return new Response(css, { headers: { 'content-type': 'text/css; charset=utf-8' } })
    if ((pathname !== '/render' && pathname !== '/render-section') || request.method !== 'POST') return new Response(null, { status: 404 })

    const model = await request.json<Model>()
    if (pathname === '/render-section') return new Response(await renderToReadableStream(<PageSections model={model} />), { headers: { 'content-type': 'text/html; charset=utf-8' } })
    const stream = await renderToReadableStream(<Page model={model} />)
    const headers = new Headers({ 'content-type': 'text/html; charset=utf-8' })
    const link = preload(model.settings)
    if (link) headers.set('link', link)
    return new Response(stream, { headers })
  },
} satisfies ExportedHandler
