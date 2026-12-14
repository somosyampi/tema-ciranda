import { Flags } from '@useyampi/store-components/flags'
import { quickBuySku } from '@useyampi/store-components/lib/cart'
import { brl } from '@useyampi/store-components/lib/format'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { QuickBuy } from '@useyampi/store-components/quick-buy'
import { Rating } from '@useyampi/store-components/rating'
import type { Model } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { EXAMPLE_IMAGE, interestFree, PLAY, type Settings } from './shared'
import Image from './shims/image'
import Link from './shims/link'

const LABELS = { add: 'Adicionar {name} à sacola' }

const cardSizes = (columns = 4, mobile = 2) => `(min-width: 1000px) ${Math.round(100 / columns)}vw, (min-width: 700px) 34vw, ${Math.round(100 / mobile)}vw`

type CardProps = { product: CardProduct; global: Settings; sizes: string; eager?: boolean; index: number; parcels: number }

function Card({ product, global, sizes, eager = false, index, parcels }: CardProps) {
  const prices = product.prices.data
  const [photo, back] = product.images.data
  const quick = global.quick_buy !== false ? quickBuySku(product) : null
  const off = prices.has_promotion && prices.percent_discount >= 1
  const pix = prices.pix && prices.pix.discount_percent > 0 ? prices.pix : null

  return (
    <li className="card" data-tile={PLAY[index % PLAY.length]}>
      <Link href={`/produto/${product.slug}`} className="card-link">
        <span className="card-media">
          {photo && <Image src={photo.url} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />}
          {/* Fica com display: none até o hover: com loading="lazy", o navegador só a pede quando aparece. */}
          {back && global.card_hover !== false && <Image className="card-back" src={back.url} alt="" fill sizes={sizes} loading="lazy" />}
          <span className="card-badges">
            {off && (
              <span className="badge badge-sale">
                <span>−{Math.round(prices.percent_discount)}%</span>
              </span>
            )}
            <Flags flags={product.flags?.data} />
          </span>
        </span>
        <span className="card-name">{product.name}</span>
        {product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} /> : null}
      </Link>
      <div className="card-price">
        <Price prices={prices} />
        {pix && (
          <p className="card-pix">
            <strong>{brl(pix.price)}</strong> no Pix
          </p>
        )}
        {global.card_installments !== false && parcels > 1 && <p className="card-parcels">em até {parcels}x sem juros</p>}
      </div>
      {quick ? (
        <QuickBuy skuId={quick} name={product.name} labels={LABELS} />
      ) : (
        // O card inteiro já é o link: este repete o destino para o mouse, fora do teclado e do leitor de tela.
        global.quick_buy !== false && <Link href={`/produto/${product.slug}`} className="quick-buy" tabIndex={-1} aria-hidden="true" />
      )}
    </li>
  )
}

type GridProps = { products: CardProduct[]; model: Model; layout?: string; columns?: number; mobile?: number; eager?: number }

export function Products({ products, model, layout = 'grid', columns = 4, mobile = 2, eager = 0 }: GridProps) {
  const sizes = cardSizes(columns, mobile)
  const rail = layout === 'rail'
  const parcels = interestFree(model.store)
  const list = (
    <ul
      className={rail ? 'products rail' : 'products'}
      data-layout={layout}
      data-card={model.settings.card_style || 'bubble'}
      style={{ '--cols': columns, '--cols-t': Math.min(columns, 3), '--cols-m': mobile } as CSSProperties}
      tabIndex={rail ? 0 : undefined}
      aria-label={rail ? 'Produtos' : undefined}
    >
      {products.map((product, index) => (
        <Card key={product.id} product={product} global={model.settings} sizes={sizes} eager={index < eager} index={index} parcels={parcels} />
      ))}
    </ul>
  )

  return rail ? <div className="rail-frame">{list}</div> : list
}

export function ExampleProducts({ model, count = 4, columns = 4 }: { model: Model; count?: number; columns?: number }) {
  return (
    <ul className="products" data-layout="grid" data-card={model.settings.card_style || 'bubble'} style={{ '--cols': columns, '--cols-t': Math.min(columns, 3), '--cols-m': 2 } as CSSProperties}>
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="card" data-tile={PLAY[index % PLAY.length]}>
          <span className="card-link">
            <span className="card-media">
              <img className="example" src={EXAMPLE_IMAGE} alt="" />
            </span>
            <span className="card-name">Nome do produto</span>
          </span>
          <div className="card-price">
            <p className="price">
              <span>R$ 0,00</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
