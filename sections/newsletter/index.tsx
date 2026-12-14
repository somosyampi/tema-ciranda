import { whatsappUrl } from '@useyampi/store-components/topbar'
import { Block, Doodle, Hint, Icon, Marked, route, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Newsletter({ settings, store, preview }: Props) {
  // Sem link próprio, o botão leva ao WhatsApp da loja; sem os dois, não há para onde chamar e a seção some.
  const whatsapp = store.company.whatsapp?.number ? whatsappUrl(store.company.whatsapp) : null
  const href = settings.link ? route(settings.link, store) : whatsapp
  if (!href && !preview) return null
  const external = !!href && /^https?:/.test(href)

  return (
    <Block settings={settings} name="newsletter">
      <div className="wrap">
        <div className="club-box" data-layout={settings.layout}>
          <span className="club-art" aria-hidden="true">
            <Doodle name="heart" />
            <Doodle name="star" />
            <Doodle name="balloon" />
          </span>
          <div className="club-text">
            {settings.eyebrow && <p className="sticker">{settings.eyebrow}</p>}
            {settings.title && (
              <h2>
                <Marked text={settings.title} mark={settings.title_mark} />
              </h2>
            )}
            {settings.text && <p className="lede">{settings.text}</p>}
          </div>
          {href && settings.cta_label && (
            <div className="club-action">
              <Link href={href} className="button" {...(external && { target: '_blank', rel: 'noopener' })}>
                {settings.cta_label}
                <Icon name="arrow-right" />
              </Link>
              {settings.note && <p className="note">{settings.note}</p>}
            </div>
          )}
        </div>
      </div>
      {!href && <Hint>Coloque o link do botão: um grupo do WhatsApp, um formulário ou o perfil da loja.</Hint>}
    </Block>
  )
}
