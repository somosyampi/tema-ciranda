import type { Banner } from '@useyampi/store-components/lib/home'
import { Actions, Art, Doodle, Icon, isFirst, Marked, Scene, type Props, type Settings } from '../../src/shared'

export default function Hero({ id, settings, store, model }: Props) {
  const banners: Banner[] = settings.banners
  const style = (model.settings.hero_style as string) || 'arch'
  const priority = isFirst(model, id)
  const arch = style === 'arch'
  const sizes = arch ? '(min-width: 900px) 46vw, 100vw' : '100vw'
  const first = store.categories[0]
  const buttons = { ...settings, cta_link: settings.cta_link || (first ? `/${first.slug}` : '/') }
  const chips = (settings.chips as Settings[]).filter((chip) => chip.text)
  const artOnly = style === 'art' && banners.length > 0

  const media = (
    <div className="hero-media">
      {banners.length > 0 ? (
        // ponytail: sem troca automática, que pede JavaScript; as setas e os marcadores são os do navegador (::scroll-button), onde houver.
        <ul className="hero-slides rail" data-count={banners.length} tabIndex={banners.length > 1 ? 0 : undefined} aria-label={banners.length > 1 ? 'Banners' : undefined}>
          {banners.map((banner, index) => (
            <li key={banner.id}>
              <Art banner={banner} store={store} sizes={sizes} priority={priority && index === 0} link={artOnly} portrait={arch} />
            </li>
          ))}
        </ul>
      ) : (
        <Scene kind={settings.scene} />
      )}
    </div>
  )
  const text = !artOnly && (settings.eyebrow || settings.title || settings.text || settings.cta_label) && (
    <div className="hero-text">
      {settings.eyebrow && (
        <p className="hero-eyebrow">
          <Icon name="star" />
          {settings.eyebrow}
        </p>
      )}
      {settings.title && (
        <h2>
          <Marked text={settings.title} mark={settings.title_mark} />
        </h2>
      )}
      {settings.text && <p className="lede">{settings.text}</p>}
      <Actions settings={buttons} store={store} />
      {chips.length > 0 && (
        <ul className="hero-chips">
          {chips.map((chip, index) => (
            <li key={index}>
              <Icon name={chip.icon} />
              {chip.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  )

  return (
    <section
      className="hero"
      data-style={style}
      data-height={settings.height}
      data-align={settings.align}
      data-wide={settings.full_width || undefined}
      data-photo={banners.length > 0 || undefined}
      data-scheme={settings.scheme || 'surface'}
      data-edged={(arch && (settings.scheme || 'surface') !== 'bg') || undefined}
      data-scene={!banners.length && settings.scene !== 'auto' ? settings.scene : undefined}
    >
      <div className="hero-inner">
        {media}
        {text}
        {arch && (
          <span className="hero-doodles" aria-hidden="true">
            <Doodle name="sun" className="hero-sun" />
            <Doodle name="cloud" className="hero-cloud" />
            <Doodle name="star" className="hero-star" />
            <Doodle name="spark" className="hero-spark" />
          </span>
        )}
      </div>
    </section>
  )
}
