import { CartButton } from '@useyampi/store-components/cart'
import type { Category } from '@useyampi/store-components/lib/types'
import { SearchBox } from '@useyampi/store-components/search'
import { Doodle, Icon, play, route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const CART_LABELS = { open_one: 'Abrir a sacola, {count} item', open_other: 'Abrir a sacola, {count} itens' }

function Panel({ category }: { category: Category }) {
  const children = category.children?.data ?? []
  if (!children.length) return null

  return (
    <div className="nav-panel">
      <ul data-long={children.length > 8 || undefined}>
        {children.map((child) => (
          <li key={child.id}>
            <Link href={`/categoria/${category.slug}/${child.slug}`}>{child.name}</Link>
          </li>
        ))}
      </ul>
      <Link href={`/categoria/${category.slug}`} className="more">
        Ver tudo em {category.name}
        <Icon name="arrow-right" />
      </Link>
    </div>
  )
}

function CloudShape() {
  return (
    <svg className="logo-cloud" viewBox="0 0 240 120" aria-hidden="true" preserveAspectRatio="none">
      <g fill="currentColor">
        <circle cx="58" cy="70" r="36" />
        <circle cx="112" cy="50" r="46" />
        <circle cx="168" cy="60" r="38" />
        <circle cx="206" cy="80" r="28" />
        <circle cx="34" cy="86" r="24" />
        <rect x="14" y="70" width="216" height="46" rx="23" />
      </g>
    </svg>
  )
}

export default function Header({ settings, store, model }: Props) {
  const global = model.settings
  const style = (global.header_style as string) || 'ages'
  const promotions = settings.promotions !== false ? store.promotions : []
  const tabs = (settings.tabs as Settings[]).filter((tab) => tab.label)
  const ages = tabs.map((tab, index) => (
    <li key={index} data-tile={play(tab.color, index)}>
      <Link href={route(tab.link, store)}>
        {tab.icon && tab.icon !== 'none' && <Doodle name={tab.icon} />}
        {tab.label}
      </Link>
    </li>
  ))

  return (
    <header
      className="site-header"
      data-style={style}
      data-sticky={global.header_sticky !== false || undefined}
      data-transparent={global.header_transparent || undefined}
      data-mobile-menu={global.mobile_menu}
      data-divider={settings.divider !== false || undefined}
    >
      <div className="header-bar wrap">
        <button className="icon-button menu-toggle" popoverTarget="menu" aria-label="Abrir menu">
          <Icon name="menu" />
        </button>
        <Link href="/" className="logo">
          {style === 'cloud' && <CloudShape />}
          {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes="260px" loading="eager" /> : <span className="logo-name">{store.name}</span>}
        </Link>
        <nav className="nav" aria-label="Principal">
          <ul>
            {store.categories.map((category) => (
              <li key={category.id}>
                <Link href={`/categoria/${category.slug}`}>
                  {category.name}
                  {category.children?.data.length ? <Icon name="chevron-down" /> : null}
                </Link>
                <Panel category={category} />
              </li>
            ))}
            {promotions.map((promotion) => (
              <li key={promotion.slug}>
                <Link href={`/promocao/${promotion.slug}`} className="nav-sale">
                  {promotion.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button className="search-field" popoverTarget="busca">
          <Icon name="search" />
          <span>{settings.search_hint || 'O que você procura?'}</span>
        </button>
        <div className="header-actions">
          <button className="icon-button search-toggle" popoverTarget="busca" aria-label="Buscar">
            <Icon name="search" />
          </button>
          <CartButton labels={CART_LABELS} />
        </div>
      </div>

      {style === 'ages' && ages.length > 0 && (
        <nav className="age-tabs" aria-label={settings.tabs_title || 'Compre por idade'}>
          <ul className="wrap">{ages}</ul>
        </nav>
      )}

      <div id="busca" popover="auto" className="search-panel">
        <div className="wrap">
          <SearchBox
            endpoint={model.searchUrl}
            storeId={store.id}
            complete={settings.search_complete !== false}
            popular={settings.search_popular !== false}
            terms={settings.search_terms?.split('\n')}
            panel="busca"
            labels={{ placeholder: settings.search_placeholder || 'Busque por body, pijama, tênis...', ...(settings.search_title && { top: settings.search_title }) }}
          />
          <button className="icon-button" popoverTarget="busca" popoverTargetAction="hide" aria-label="Fechar busca">
            <Icon name="close" />
          </button>
        </div>
      </div>

      <nav id="menu" popover="auto" className="menu" aria-label="Menu">
        <div className="menu-head">
          <Link href="/" className="menu-logo">
            {store.name}
          </Link>
          <button className="icon-button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Fechar menu">
            <Icon name="close" />
          </button>
        </div>
        {ages.length > 0 && (
          <div className="menu-ages">
            <p className="eyebrow">{settings.tabs_title || 'Compre por idade'}</p>
            <ul>{ages}</ul>
          </div>
        )}
        <ul className="menu-list">
          {store.categories.map((category) =>
            category.children?.data.length ? (
              <li key={category.id}>
                <details>
                  <summary>
                    {category.name}
                    <Icon name="chevron-down" />
                  </summary>
                  <ul>
                    <li>
                      <Link href={`/categoria/${category.slug}`}>Ver tudo</Link>
                    </li>
                    {category.children.data.map((child) => (
                      <li key={child.id}>
                        <Link href={`/categoria/${category.slug}/${child.slug}`}>{child.name}</Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ) : (
              <li key={category.id}>
                <Link href={`/categoria/${category.slug}`}>
                  {category.name}
                  <Icon name="chevron-right" />
                </Link>
              </li>
            ),
          )}
          {promotions.map((promotion) => (
            <li key={promotion.slug}>
              <Link href={`/promocao/${promotion.slug}`} className="nav-sale">
                {promotion.name}
                <Icon name="chevron-right" />
              </Link>
            </li>
          ))}
        </ul>
        {settings.pages !== false && store.pages.length > 0 && (
          <ul className="menu-pages">
            {store.pages.map((page) => (
              <li key={page.slug}>
                <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
              </li>
            ))}
          </ul>
        )}
        <span className="menu-art" aria-hidden="true">
          <Doodle name="cloud" />
          <Doodle name="star" />
          <Doodle name="sun" />
        </span>
      </nav>
    </header>
  )
}
