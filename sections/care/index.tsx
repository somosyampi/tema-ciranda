import { specs } from '@useyampi/store-components/lib/specs'
import { Block, Icon, Intro, play, Rich, type Props, type Settings } from '../../src/shared'

const FABRIC = /compos|tecido|material|malha/i

export default function Care({ settings, model }: Props) {
  const product = model.page === 'product' || model.page === 'landing' ? model.product : null
  const fabric = settings.show_composition !== false ? specs(product?.specifications)?.rows.find(([name]) => FABRIC.test(name)) : undefined
  const items = (settings.items as Settings[]).filter((item) => item.text)
  if (!items.length && !fabric && !settings.title) return null

  return (
    <Block settings={settings} name="care">
      <div className="wrap care-box">
        <div className="care-main">
          <Intro settings={{ ...settings, text: null }} />
          {fabric && (
            <p className="care-fabric">
              <Icon name="cloud" />
              <span>
                <small>{fabric[0]}</small>
                <strong>{fabric[1]}</strong>
              </span>
            </p>
          )}
          <Rich value={settings.text} />
        </div>
        {items.length > 0 && (
          <ul className="care-list">
            {items.map((item, index) => (
              <li key={index} data-tile={play(item.color, index)}>
                <span className="care-icon">
                  <Icon name={item.icon} />
                </span>
                {item.text}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Block>
  )
}
