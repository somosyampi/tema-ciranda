import { brl } from '@useyampi/store-components/lib/format'
import { Price } from '@useyampi/store-components/price'
import { BUY_ID, Hint, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

export default function BuyBar({ settings, model, preview }: Props) {
  if (model.page !== 'product' && model.page !== 'landing') return null
  const { name, images, prices, variations } = model.product
  const photo = images[0]
  const pix = settings.show_pix !== false && prices.pix && prices.pix.discount_percent > 0 ? prices.pix : null
  const label = settings.button || (variations.length ? `Escolher ${variations[0].name.toLowerCase()}` : 'Comprar agora')

  return (
    <>
      {preview && <Hint>A barra de compra aparece no computador quando o bloco de compra sai da tela.</Hint>}
      <aside className="buy-bar" data-style={model.settings.buy_bar_style || 'pill'} aria-label="Compra rápida">
        <div className="buy-bar-inner">
          {photo && (
            <span className="buy-bar-media">
              <Image src={photo.url} alt="" width={56} height={56} />
            </span>
          )}
          <p className="buy-bar-name">{name}</p>
          <div className="buy-bar-price">
            <Price prices={prices} />
            {pix && (
              <p className="card-pix">
                <strong>{brl(pix.price)}</strong> no Pix
              </p>
            )}
          </div>
          <a href={`#${BUY_ID}`} className="button">
            {label}
          </a>
        </div>
      </aside>
    </>
  )
}
