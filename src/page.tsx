import { CartProvider } from '@useyampi/store-components/cart'
import { CookieNotice } from '@useyampi/store-components/cookie-notice'
import type { Model, SectionModel } from '@useyampi/storefront-core/model'
import { sections as registry } from '@useyampi/storefront-core/sections'
import type { GroupKind } from '@useyampi/storefront-core/theme'
import { Doodle, Icon, type Settings } from './shared'

const cartOptions = (settings: Settings) => ({
  variant: settings.cart_layout as string,
  labels: {
    title: (settings.cart_title as string) || 'Sua sacola',
    close: 'Fechar a sacola',
    empty: 'Sua sacola está vazia.',
    failed: 'Não foi possível atualizar a sacola. Tente de novo.',
    savings: 'Você economizou',
    checkout: (settings.cart_button as string) || 'Finalizar compra',
  },
  savings: { items: settings.cart_item_savings === true, total: settings.cart_savings === true },
  empty: {
    text: settings.cart_empty_text,
    action: settings.cart_empty_button ? { label: settings.cart_empty_button as string, href: (settings.cart_empty_link as string | null) || '/' } : undefined,
  },
})

function Section({ section, model }: { section: SectionModel; model: Model }) {
  const Own = registry[section.type]
  return Own ? <Own id={section.id} settings={section.settings} store={model.store} model={model} preview={model.preview === true} /> : null
}

function Sections({ model, sections = model.sections, group }: { model: Model; sections?: SectionModel[]; group?: GroupKind }) {
  return sections.map((section) => (
    // @ts-expect-error
    <yampi-section key={section.id} data-id={section.id} data-type={section.type} data-group={group}>
      <Section section={section} model={model} />
    </yampi-section>
  ))
}

export function PageSections({ model }: { model: Model }) {
  return (
    <CartProvider checkout={model.store.checkout} {...cartOptions(model.settings)}>
      <Sections model={model} />
    </CartProvider>
  )
}

function NotFound() {
  return (
    <div className="not-found wrap">
      <span className="not-found-art" aria-hidden="true">
        <Doodle name="cloud" className="not-found-cloud" />
        <span className="not-found-code">404</span>
        <Doodle name="star" className="not-found-star" />
      </span>
      <h1>Ops, essa página saiu para brincar</h1>
      <p className="lede">O endereço pode ter mudado ou o produto não está mais à venda. Que tal buscar o que você procura?</p>
      <form action="/busca" role="search" className="not-found-search">
        <input type="search" name="q" placeholder="Body, pijama, tênis..." aria-label="Buscar produtos" required minLength={2} />
        <button className="button" aria-label="Buscar">
          <Icon name="search" />
        </button>
      </form>
      <a href="/" className="more">
        Voltar para o início
        <Icon name="arrow-right" />
      </a>
    </div>
  )
}

function Content({ model }: { model: Model }) {
  if (model.page === 'home')
    return (
      <>
        <h1 className="sr-only">{model.store.name}</h1>
        <Sections model={model} />
      </>
    )
  if (model.page === 'not-found') return <NotFound />
  return <Sections model={model} />
}

export function Page({ model }: { model: Model }) {
  const { store, settings } = model

  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <CartProvider checkout={store.checkout} {...cartOptions(settings)}>
        <Sections model={model} sections={model.groups?.header ?? []} group="header" />
        <main
          id="conteudo"
          data-width={settings.page_layout === 'full' ? 'full' : undefined}
          data-page={model.page}
          data-edge={settings.edges || 'cloud'}
          data-lp={model.page === 'landing' ? settings.lp_sections || 'soft' : undefined}
        >
          <Content model={model} />
        </main>
        <Sections model={model} sections={model.groups?.footer ?? []} group="footer" />
      </CartProvider>
      {store.cookies && <CookieNotice href={`/atendimento/${store.cookies.slug}`} labels={{ accept: 'Combinado' }} />}
      <script type="module" src={__CLIENT_SCRIPT__} />
    </>
  )
}

declare const __CLIENT_SCRIPT__: string
