import { LandingOffer } from '@useyampi/store-components/landing-offer'
import { Doodle, Icon, play, type Props, type Settings } from '../../src/shared'
import { PHOTO_SIZES, THUMB, VIEW_LABELS } from '../product-main'

const { add, ...LABELS } = VIEW_LABELS

export default function KitOffer({ settings, store, model }: Props) {
  if (model.page !== 'landing') return null
  const { name, images, prices, installments, variations, skus, flags, tiers, spend, kits, rated } = model.product
  const gallery = model.settings.product_gallery === 'side' ? 'side' : 'dots'
  const style = (model.settings.lp_offer as string) || 'card'
  const trust = ((model.settings.lp_trust as Settings[] | null) ?? []).filter((item) => item.text)

  return (
    <div className="product-page lp-offer" data-offer={style} data-gallery={gallery} data-trust="cards">
      {style === 'card' && (
        <span className="product-doodles" aria-hidden="true">
          <Doodle name="cloud" className="pd-cloud-1" />
          <Doodle name="cloud" className="pd-cloud-2" />
          <Doodle name="star" className="pd-star" />
          <Doodle name="sun" className="pd-sun" />
        </span>
      )}
      <div className="product-stage wrap">
        <LandingOffer
          settings={settings}
          product={{ name, images, prices, installments, variations, skus, flags, tiers, spend, kits, rated: rated && { ratings: rated.ratings } }}
          checkout={store.checkout}
          cashbacks={store.cashbacks}
          sizes={PHOTO_SIZES}
          thumb={THUMB}
          labels={{ ...LABELS, addKit: 'Adicionar kit à sacola', buyKit: 'Comprar o kit' }}
        >
          {trust.length > 0 && (
            <ul className="product-trust">
              {trust.map((item, index) => (
                <li key={index} data-tile={play(undefined, index)}>
                  <Icon name={item.icon} />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          )}
        </LandingOffer>
      </div>
    </div>
  )
}
