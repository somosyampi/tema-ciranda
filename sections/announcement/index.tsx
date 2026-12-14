import type { Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Icon, interestFree, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

function payment(store: Store) {
  const pix = store.payment_methods.find((method) => method.type === 'pix')?.discount_percent
  const installments = interestFree(store)
  return [pix ? { icon: 'pix', text: `${pix}% off no Pix` } : null, installments > 1 ? { icon: 'card', text: `Até ${installments}x sem juros` } : null].filter(Boolean) as Settings[]
}

export default function Announcement({ settings, store, model }: Props) {
  const written = (settings.messages as Settings[]).filter((message) => message.text)
  const messages = written.length ? written : payment(store)
  if (!messages.length || (settings.only_home && model.page !== 'home')) return null
  const colors = { '--bar-bg': settings.background ?? undefined, '--bar-fg': settings.color ?? undefined, '--count': messages.length } as CSSProperties

  return (
    <aside className="announcement" style={colors} aria-label="Avisos da loja">
      <ul className="wrap" data-count={messages.length}>
        {messages.map((message, index) => {
          const content = (
            <>
              {message.icon && message.icon !== 'none' && <Icon name={message.icon} />}
              {message.text}
            </>
          )
          return <li key={index}>{message.link ? <Link href={route(message.link, store)}>{content}</Link> : <span>{content}</span>}</li>
        })}
      </ul>
    </aside>
  )
}
