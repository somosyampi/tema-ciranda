import { Block, ctaHref, Icon, Marked, play, Rich, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

const BURST = Array.from({ length: 48 }, (_, index) => {
  const radius = index % 2 ? 91 : 99
  const angle = (index / 48) * 2 * Math.PI
  return `${(100 + radius * Math.cos(angle)).toFixed(1)},${(100 + radius * Math.sin(angle)).toFixed(1)}`
}).join(' ')

export function Seal({ id, number, unit, ring, color }: { id: string; number: string; unit?: string; ring?: string; color?: string }) {
  return (
    <span className="seal" data-tile={play(color, 1)} aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <polygon className="seal-burst" points={BURST} />
        <circle className="seal-line" cx="100" cy="100" r="80" />
        {ring && (
          <>
            <path id={`arco-${id}`} d="M100 100m-66 0a66 66 0 1 1 132 0a66 66 0 1 1-132 0" fill="none" />
            <text className="seal-ring">
              <textPath href={`#arco-${id}`} textLength="406" lengthAdjust="spacing">
                {`${ring} • ${ring} • `}
              </textPath>
            </text>
          </>
        )}
      </svg>
      <span className="seal-number">{number}</span>
      {unit && <span className="seal-unit">{unit}</span>}
    </span>
  )
}

export default function Guarantee({ id, settings, store, model }: Props) {
  if (!settings.title && !settings.number) return null
  const bullets = (settings.bullets as Settings[]).filter((bullet) => bullet.text)
  const href = settings.cta_label ? ctaHref(settings.cta_link, store, model) : null

  return (
    <Block settings={settings} name="guarantee">
      <div className="wrap guarantee-box" data-flip={settings.flip || undefined}>
        {settings.number && <Seal id={id} number={settings.number} unit={settings.unit} ring={settings.ring} color={settings.color} />}
        <div className="guarantee-text">
          {settings.eyebrow && <p className="sticker">{settings.eyebrow}</p>}
          {settings.title && (
            <h2>
              <Marked text={settings.title} mark={settings.title_mark} />
            </h2>
          )}
          <Rich value={settings.text} />
          {bullets.length > 0 && (
            <ul className="guarantee-bullets">
              {bullets.map((bullet, index) => (
                <li key={index}>
                  <Icon name="check" />
                  {bullet.text}
                </li>
              ))}
            </ul>
          )}
          {href && (
            <Link href={href} className="button">
              {settings.cta_label}
            </Link>
          )}
        </div>
      </div>
    </Block>
  )
}
