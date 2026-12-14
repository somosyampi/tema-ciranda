import { LandingCountdown } from '@useyampi/store-components/landing-countdown'
import { Block, Doodle, Marked, route, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const ART: Record<string, string[]> = {
  school: ['pencil', 'star', 'pencil', 'spark', 'star'],
  kids: ['balloon', 'star', 'balloon', 'spark', 'heart'],
  gifts: ['gift', 'star', 'gift', 'spark', 'heart'],
  night: ['moon', 'star', 'spark', 'star', 'cloud'],
}

export default function Seasonal({ settings, store }: Props) {
  if (!settings.title && !settings.text && !settings.image) return null
  const art = ART[settings.theme] ?? ART.kids
  const countdown = settings.countdown && settings.ends_at

  return (
    <Block settings={settings} name="seasonal">
      <div className="wrap">
        <div className="seasonal-box" data-theme={settings.theme} data-flip={settings.flip || undefined}>
          <div className="seasonal-art">
            {settings.image ? (
              <Image src={settings.image.url} alt={settings.image.alt} fill sizes="(min-width: 900px) 40vw, 100vw" />
            ) : (
              <span className="seasonal-scene" aria-hidden="true">
                {art.map((name, index) => (
                  <Doodle key={index} name={name} className={`seasonal-d${index + 1}`} />
                ))}
              </span>
            )}
          </div>
          <div className="seasonal-text">
            {settings.eyebrow && <p className="sticker">{settings.eyebrow}</p>}
            {settings.title && (
              <h2>
                <Marked text={settings.title} mark={settings.title_mark} />
              </h2>
            )}
            {settings.text && <p className="lede">{settings.text}</p>}
            {countdown && <LandingCountdown settings={{ mode: 'date', ends_at: settings.ends_at, title: settings.countdown_title || 'Termina em', ended: 'hide' }} />}
            {settings.cta_label && (
              <Link href={route(settings.cta_link, store)} className="button">
                {settings.cta_label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </Block>
  )
}
