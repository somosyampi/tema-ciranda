import type { CSSProperties } from 'react'
import { Icon, ownColors, play, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function TrustBar({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.text)
  if (!items.length) return null

  return (
    <section className="trust" data-scheme={settings.scheme || 'bg'} data-style={settings.style || 'pills'} style={ownColors(settings)} aria-label="Vantagens da loja">
      <ul className="wrap" style={{ '--n': Math.min(items.length, 4) } as CSSProperties}>
        {items.map((item, index) => {
          const content = (
            <>
              <span className="trust-icon">
                <Icon name={item.icon} />
              </span>
              <span>
                <strong>{item.text}</strong>
                {item.detail && <small>{item.detail}</small>}
              </span>
            </>
          )
          return (
            <li key={index} data-tile={play(item.color, index)}>
              {item.link ? <Link href={route(item.link, store)}>{content}</Link> : content}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
