import { brl } from '@useyampi/store-components/lib/format'
import { BUY_ID, Block, Doodle, Icon, Marked, PLAY, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

export default function Bundle({ settings, model }: Props) {
  if (model.page !== 'landing') return null
  const { prices, images } = model.product
  const pieces = Number(settings.pieces) || 0
  const items = (settings.items as Settings[]).filter((item) => item.text)
  const saving = prices.has_promotion && prices.price_sale > prices.price ? prices.price_sale - prices.price : 0
  const pix = prices.pix && prices.pix.discount_percent > 0 ? prices.pix : null
  const parcels = prices.installments?.data?.text

  return (
    <Block settings={settings} name="bundle">
      <div className="wrap bundle-box">
        <div className="bundle-art">
          <ul className="bundle-photos" data-count={Math.min(images.length, 3)}>
            {images.slice(0, 3).map((image, index) => (
              <li key={image.url} data-tile={PLAY[index]}>
                <Image src={image.url} alt="" fill sizes="(min-width: 900px) 22vw, 50vw" />
              </li>
            ))}
          </ul>
          {pieces > 0 ? (
            <span className="bundle-count">
              <strong>{pieces}</strong>
              <span>{settings.pieces_label || 'peças'}</span>
            </span>
          ) : (
            <Doodle name="gift" className="bundle-gift" />
          )}
        </div>
        <div className="bundle-text">
          {settings.eyebrow && <p className="sticker">{settings.eyebrow}</p>}
          {settings.title && (
            <h2>
              <Marked text={settings.title} mark={settings.title_mark} />
            </h2>
          )}
          {settings.text && <p className="lede">{settings.text}</p>}
          {items.length > 0 && (
            <ul className="bundle-items">
              {items.map((item, index) => (
                <li key={index}>
                  <Icon name="check" />
                  {item.text}
                </li>
              ))}
            </ul>
          )}
          <div className="bundle-price">
            {saving > 0 && (
              <p className="bundle-was">
                De <s>{brl(prices.price_sale)}</s>
              </p>
            )}
            <p className="bundle-now">
              {saving > 0 && <span>por </span>}
              <strong>{brl(prices.price)}</strong>
            </p>
            {saving > 0 && (
              <p className="bundle-saving">
                Você economiza {brl(saving)} ({Math.round((saving / prices.price_sale) * 100)}%)
              </p>
            )}
            {pieces > 1 && <p className="bundle-per">Sai a {brl(prices.price / pieces)} por peça</p>}
            {pix && (
              <p className="bundle-pix">
                <Icon name="pix" />
                <span>
                  <strong>{brl(pix.price)}</strong> no Pix ({pix.discount_percent}% off)
                </span>
              </p>
            )}
            {parcels && <p className="note">ou {parcels}</p>}
          </div>
          <a href={`#${BUY_ID}`} className="button">
            {settings.cta_label || 'Quero o kit'}
          </a>
        </div>
      </div>
    </Block>
  )
}
