import { Rating } from '@useyampi/store-components/rating'
import type { ImageValue, ReviewValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Block, Hint, Intro, PLAY, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Quote = { rating: number; message: string; name: string; detail: string | null; photo: ImageValue | null; product: { name: string; slug: string } | null }

const EXAMPLES: Quote[] = [
  { rating: 5, message: 'O depoimento de uma mãe ou de um pai aparece aqui, com a nota que deu à loja.', name: 'Nome', detail: 'Mãe do Theo, 2 anos', photo: null, product: null },
  { rating: 5, message: 'Escreva depoimentos que chegaram pelo WhatsApp ou escolha avaliações da loja.', name: 'Nome', detail: 'Pai da Alice, 5 anos', photo: null, product: null },
  { rating: 5, message: 'Com foto, o depoimento ganha um rosto e passa mais confiança.', name: 'Nome', detail: 'Mãe do Davi, 8 meses', photo: null, product: null },
]

export default function Testimonials({ settings, preview }: Props) {
  const written = (settings.items as Settings[])
    .filter((item) => item.quote)
    .map((item): Quote => ({ rating: Number(item.rating) || 0, message: item.quote, name: item.name || '', detail: item.detail, photo: item.photo, product: null }))
  const reviews = (settings.reviews as ReviewValue[]).map((review): Quote => ({ rating: review.rating, message: review.message, name: review.name, detail: null, photo: null, product: review.product }))
  const quotes = [...reviews, ...written]
  const shown = quotes.length || !preview ? quotes : EXAMPLES
  if (!shown.length) return null
  const rail = settings.layout === 'rail'

  return (
    <Block settings={settings} name="testimonials">
      <div className="wrap">
        <Intro settings={settings} center={settings.align !== 'left'} />
        <div className="rail-frame">
          <ul
            className={rail ? 'quotes rail' : 'quotes'}
            data-layout={settings.layout}
            data-style={settings.style || 'bubbles'}
            style={{ '--cols': Math.min(Number(settings.columns) || 3, shown.length) } as CSSProperties}
            tabIndex={rail ? 0 : undefined}
            aria-label={rail ? 'Depoimentos' : undefined}
          >
            {shown.map((quote, index) => (
              <li key={index} className="quote" data-tile={PLAY[index % PLAY.length]}>
                <div className="quote-bubble">
                  {settings.stars !== false && quote.rating > 0 && <Rating value={quote.rating} />}
                  <blockquote>{quote.message}</blockquote>
                </div>
                <p className="quote-by">
                  <span className="quote-avatar">{quote.photo ? <Image src={quote.photo.url} alt="" width={96} height={96} /> : quote.name.slice(0, 1)}</span>
                  <span>
                    <strong>{quote.name}</strong>
                    {quote.detail && <span>{quote.detail}</span>}
                    {quote.product && <Link href={`/produto/${quote.product.slug}`}>{quote.product.name}</Link>}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
        {!quotes.length && <Hint>Os depoimentos de exemplo só aparecem aqui no editor. Escreva os depoimentos ou escolha as avaliações da loja.</Hint>}
      </div>
    </Block>
  )
}
