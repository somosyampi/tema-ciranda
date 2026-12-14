import { Video } from '@useyampi/store-components/video'
import { Block, Doodle, EXAMPLE_IMAGE, Hint, Intro, type Props } from '../../src/shared'

export default function VideoSection({ settings, preview }: Props) {
  if (!settings.url && !preview) return null

  return (
    <Block settings={settings} name="video-block">
      <div className="wrap" data-width={settings.width}>
        <Intro settings={settings} center />
        <div className="video-frame">
          {settings.url ? (
            <Video url={settings.url} title={settings.title ?? ''} sizes={settings.width === 'full' ? '100vw' : '(min-width: 1100px) 1040px, 100vw'} labels={{ play: 'Assistir ao vídeo' }} />
          ) : (
            <div className="video video-example">
              <img src={EXAMPLE_IMAGE} alt="" />
            </div>
          )}
          <Doodle name="star" className="video-star" />
          <Doodle name="cloud" className="video-cloud" />
        </div>
        {!settings.url && <Hint>Cole o endereço de um vídeo do YouTube no campo da seção.</Hint>}
      </div>
    </Block>
  )
}
