import { Block, Icon, Intro, PLAY, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Sizes({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.label)
  if (!items.length) return null
  const groups = [...Map.groupBy(items, (item) => (item.group as string) || '')]

  return (
    <Block settings={settings} name="sizes">
      <div className="wrap sizes-box" data-layout={settings.layout || 'tags'}>
        <div className="sizes-intro">
          <span className="sizes-icon" aria-hidden="true">
            <Icon name="hanger" />
          </span>
          <Intro settings={settings} />
          {settings.tip && <p className="sizes-tip">{settings.tip}</p>}
        </div>
        <div className="sizes-groups">
          {groups.map(([group, sizes], groupIndex) => (
            <div key={group || groupIndex} className="sizes-group">
              {group && <p className="eyebrow">{group}</p>}
              <ul className="size-chips">
                {sizes.map((size, index) => (
                  <li key={index} data-tile={PLAY[(groupIndex + index) % PLAY.length]}>
                    <Link href={size.link ? route(size.link, store) : `/busca?q=${encodeURIComponent(size.label)}`}>{size.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Block>
  )
}
