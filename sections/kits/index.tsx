import { brl } from '@useyampi/store-components/lib/format'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import type { CollectionValue } from '@useyampi/storefront-core/model'
import { Price } from '@useyampi/store-components/price'
import { Block, Doodle, EXAMPLE_IMAGE, Hint, Intro, More, PLAY, route, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

function KitCard({ product, index, badge, button }: { product: CardProduct; index: number; badge: string; button: string }) {
  const prices = product.prices.data
  const saving = prices.has_promotion ? prices.price_sale - prices.price : 0
  const pix = prices.pix && prices.pix.discount_percent > 0 ? prices.pix : null
  const photo = product.images.data[0]

  return (
    <li className="kit-card" data-tile={PLAY[index % PLAY.length]}>
      <Link href={`/produto/${product.slug}`} className="kit-card-link">
        <span className="kit-card-media">
          {photo && <Image src={photo.url} alt="" fill sizes="(min-width: 900px) 22vw, 70vw" />}
          {badge && <span className="kit-sticker">{badge}</span>}
        </span>
        <span className="kit-card-name">{product.name}</span>
      </Link>
      <div className="kit-card-price">
        <Price prices={prices} />
        {saving >= 0.01 && <p className="kit-card-saving">Economize {brl(saving)}</p>}
        {pix && (
          <p className="card-pix">
            <strong>{brl(pix.price)}</strong> no Pix
          </p>
        )}
      </div>
      <Link href={`/produto/${product.slug}`} className="button button-small" tabIndex={-1} aria-hidden="true">
        {button}
      </Link>
    </li>
  )
}

export default function Kits({ settings, store, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const products = collection?.products ?? []
  if (!products.length && !preview) return null
  const href = settings.link ? route(settings.link, store) : collection ? `/colecao/${collection.slug}` : null
  const link = settings.link_label && href && <More href={href} label={settings.link_label} />

  return (
    <Block settings={settings} name="kits">
      <div className="wrap kits-box" data-layout={settings.layout || 'side'}>
        <div className="kits-intro">
          <Doodle name="gift" className="kits-doodle" />
          <Intro settings={settings} />
          {link}
        </div>
        {products.length ? (
          <ul className="kits-list">
            {products.map((product, index) => (
              <KitCard key={product.id} product={product} index={index} badge={settings.badge} button={settings.button || 'Ver o kit'} />
            ))}
          </ul>
        ) : (
          <div>
            <ul className="kits-list">
              {[0, 1, 2].map((index) => (
                <li key={index} className="kit-card" data-tile={PLAY[index]}>
                  <span className="kit-card-media">
                    <img className="example" src={EXAMPLE_IMAGE} alt="" />
                    {settings.badge && <span className="kit-sticker">{settings.badge}</span>}
                  </span>
                  <span className="kit-card-name">Kit com 3 peças</span>
                  <p className="price">
                    <span>R$ 0,00</span>
                  </p>
                </li>
              ))}
            </ul>
            <Hint>Escolha a coleção com os kits da loja, como os conjuntos e os kits de bodies.</Hint>
          </div>
        )}
      </div>
    </Block>
  )
}
