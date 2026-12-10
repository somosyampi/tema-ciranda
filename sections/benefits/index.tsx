import type { CSSProperties } from 'react'
import { Block, ctaHref, Icon, Intro, play, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Benefits({ settings, store, model }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title || item.text)
  if (!items.length) return null
  const href = settings.cta_label ? ctaHref(settings.cta_link, store, model) : null

  return (
    <Block settings={settings} name="benefits">
      <div className="wrap">
        <Intro settings={settings} center={settings.align !== 'left'} />
        <ul className="benefits-list" data-layout={settings.layout || 'cards'} style={{ '--cols': Math.min(items.length, 4) } as CSSProperties}>
          {items.map((item, index) => (
            <li key={index} data-tile={play(item.color, index)}>
              <span className="benefit-icon">
                <Icon name={item.icon} />
              </span>
              <span className="benefit-text">
                {item.title && <h3>{item.title}</h3>}
                {item.text && <p>{item.text}</p>}
              </span>
            </li>
          ))}
        </ul>
        {href && (
          <p className="block-cta">
            <Link href={href} className="button">
              {settings.cta_label}
            </Link>
          </p>
        )}
      </div>
    </Block>
  )
}
