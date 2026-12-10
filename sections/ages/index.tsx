import type { CSSProperties } from 'react'
import { Block, Doodle, Intro, play, route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function Ages({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.label)
  if (!items.length) return null

  return (
    <Block settings={settings} name="ages">
      <div className="wrap">
        <Intro settings={settings} center={settings.align !== 'left'} />
        <ul className="ages-list" data-layout={settings.layout || 'circles'} style={{ '--n': items.length } as CSSProperties}>
          {items.map((item, index) => (
            <li key={index} data-tile={play(item.color, index)}>
              <Link href={route(item.link, store)}>
                <span className="ages-media">
                  {item.image ? <Image src={item.image.url} alt="" fill sizes="(min-width: 900px) 18vw, 42vw" /> : <Doodle name={item.icon || 'cloud'} />}
                </span>
                <span className="ages-text">
                  <span className="ages-label">{item.label}</span>
                  {item.caption && <span className="ages-caption">{item.caption}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}
