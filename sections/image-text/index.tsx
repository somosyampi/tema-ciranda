import type { Banner } from '@useyampi/store-components/lib/home'
import { Actions, Art, Block, Doodle, exampleBanner, isFirst, Marked, Rich, type Props } from '../../src/shared'

export default function ImageText({ id, settings, store, model, preview }: Props) {
  const banners: Banner[] = (settings.banners.length || !preview ? settings.banners : [exampleBanner(-1)]).slice(0, 2)

  return (
    <Block settings={settings} name="image-text">
      <div
        className="image-text-grid wrap"
        data-flip={settings.flip || undefined}
        data-media={settings.media_width}
        data-valign={settings.valign}
        data-shape={settings.shape || 'blob'}
        data-count={banners.length || undefined}
      >
        {banners.length > 0 && (
          <div className="image-text-media">
            {banners.map((banner, index) => (
              <Art key={banner.id} banner={banner} store={store} sizes={index ? '(min-width: 900px) 20vw, 40vw' : '(min-width: 900px) 50vw, 100vw'} priority={isFirst(model, id) && index === 0} portrait />
            ))}
            <Doodle name="star" className="image-text-star" />
            <Doodle name="cloud" className="image-text-cloud" />
          </div>
        )}
        <div className="image-text-body">
          {settings.eyebrow && <p className="sticker">{settings.eyebrow}</p>}
          {settings.title && (
            <h2>
              <Marked text={settings.title} mark={settings.title_mark} />
            </h2>
          )}
          <Rich value={settings.text} />
          <Actions settings={settings} store={store} />
        </div>
      </div>
    </Block>
  )
}
