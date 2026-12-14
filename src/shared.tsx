import type { Banner } from '@useyampi/store-components/lib/home'
import type { RichText as RichValue } from '@useyampi/store-components/lib/rich-text'
import { toRoute } from '@useyampi/store-components/lib/routes'
import { Prose } from '@useyampi/store-components/prose'
import { RichText } from '@useyampi/store-components/rich-text'
import type { Model, Store } from '@useyampi/storefront-core/model'
import type { SectionProps } from '@useyampi/storefront-core/sections'
import type { CSSProperties, ReactNode } from 'react'
import { ICONS } from './icons'
import { getImageProps } from './shims/image'
import Link from './shims/link'

export type Settings = Record<string, any>
export type Props = SectionProps<Settings>

export const EXAMPLE_IMAGE = '/_yampi/tema/placeholder.svg'
export const exampleBanner = (id: number): Banner => ({ id, name: '', link: null, image_url: EXAMPLE_IMAGE, mobile_image_url: null, dimensions: null })

export const PLAY = ['sky', 'sun', 'coral', 'leaf']
export const play = (color: unknown, index: number) => (PLAY.includes(color as string) ? (color as string) : PLAY[index % PLAY.length])

// A primeira seção da página é a que costuma ter o maior elemento da tela (LCP): só ela carrega a imagem sem esperar.
export const isFirst = (model: Model, id: string) => model.sections[0]?.id === id

export const route = (link: string | null | undefined, store: Store) => toRoute(link || '/', store.base_url)

export const sectionOf = (model: Model, type: string) => model.sections.find((section) => section.type === type)

export const BUY_ID = 'comprar'

export const ctaHref = (link: string | null | undefined, store: Store, model: Model) =>
  link ? route(link, store) : model.page === 'landing' || model.page === 'product' ? `#${BUY_ID}` : null

export function Hint({ children }: { children: ReactNode }) {
  return <p className="hint">{children}</p>
}

export function Icon({ name, className = 'icon' }: { name: string; className?: string }) {
  const d = ICONS[name]
  if (!d) return null

  return (
    <svg className={className} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export function Doodle({ name, className = '' }: { name: string; className?: string }) {
  return <span className={`doodle doodle-${name} ${className}`} aria-hidden="true" />
}

export function Rich({ value }: { value: string | RichValue | null }) {
  if (!value?.length) return null
  return typeof value === 'string' ? <Prose html={value} /> : <RichText value={value} />
}

export function Marked({ text, mark }: { text: string; mark?: string | null }) {
  const at = mark ? text.indexOf(mark) : -1
  if (at < 0) return text

  return (
    <>
      {text.slice(0, at)}
      <mark className="squiggle">{mark}</mark>
      {text.slice(at + mark!.length)}
    </>
  )
}

export const ownColors = (settings: Settings) => ({ '--bg': settings.background ?? undefined, '--fg': settings.color ?? undefined }) as CSSProperties

export function Block({ settings, name, children, id }: { settings: Settings; name: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className={`block ${name}`} data-scheme={settings.scheme || 'bg'} data-pad={settings.padding || 'm'} style={ownColors(settings)}>
      {children}
    </section>
  )
}

export function Intro({ settings, link, center }: { settings: Settings; link?: ReactNode; center?: boolean }) {
  const { eyebrow, title, text } = settings
  if (!eyebrow && !title && !text && !link) return null

  return (
    <header className="intro" data-align={center || settings.align === 'center' ? 'center' : undefined}>
      <div className="intro-text">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {title && (
          <h2>
            <Marked text={title} mark={settings.title_mark} />
          </h2>
        )}
        {typeof text === 'string' ? text && <p className="lede">{text}</p> : <Rich value={text} />}
      </div>
      {link}
    </header>
  )
}

export function More({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="more">
      {label}
      <Icon name="arrow-right" />
    </Link>
  )
}

export function Actions({ settings, store }: { settings: Settings; store: Store }) {
  const buttons = [
    { label: settings.cta_label, link: settings.cta_link, className: 'button' },
    { label: settings.cta2_label, link: settings.cta2_link, className: 'button button-secondary' },
  ].filter((button) => button.label)
  if (!buttons.length) return null

  return (
    <div className="actions">
      {buttons.map((button) => (
        <Link key={button.className} href={route(button.link, store)} className={button.className}>
          {button.label}
        </Link>
      ))}
    </div>
  )
}

export const interestFree = (store: Store) => store.payment_methods.find((method) => method.type === 'credit_card')?.installments?.interest_free ?? 0

const PORTRAIT = { width: 800, height: 1000 }
const WIDE = { width: 1440, height: 640 }

const size = (banner: Banner, art: 'desktop' | 'mobile', fallback: { width: number; height: number }) => ({
  width: Math.round(Number(banner.dimensions?.[art].width)) || fallback.width,
  height: Math.round(Number(banner.dimensions?.[art].height)) || fallback.height,
})

type ArtProps = { banner: Banner; store: Store; sizes: string; priority?: boolean; className?: string; link?: boolean; portrait?: boolean }

export function Art({ banner, store, sizes, priority = false, className, link = true, portrait = false }: ArtProps) {
  const common = { alt: banner.name, sizes, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  const desktop = getImageProps({ ...common, src: banner.image_url, ...size(banner, 'desktop', portrait ? PORTRAIT : WIDE) }).props
  const mobile = banner.mobile_image_url && getImageProps({ ...common, src: banner.mobile_image_url, ...size(banner, 'mobile', PORTRAIT) }).props

  const picture = (
    <picture className={className}>
      {mobile && <source media="(max-width: 699px)" srcSet={mobile.srcSet ?? mobile.src} sizes={sizes} width={mobile.width} height={mobile.height} />}
      <img {...desktop} />
    </picture>
  )

  return link && banner.link ? <Link href={route(banner.link, store)}>{picture}</Link> : picture
}

export function Scene({ kind = 'auto' }: { kind?: string }) {
  return (
    <span className="scene" data-scene={kind === 'auto' ? undefined : kind} aria-hidden="true">
      <span className="scene-sun" />
      <span className="scene-rainbow" />
      <Doodle name="cloud" className="scene-cloud scene-cloud-1" />
      <Doodle name="cloud" className="scene-cloud scene-cloud-2" />
      <Doodle name="cloud" className="scene-cloud scene-cloud-3" />
      <Doodle name="star" className="scene-star scene-star-1" />
      <Doodle name="spark" className="scene-star scene-star-2" />
      <span className="scene-hill scene-hill-1" />
      <span className="scene-hill scene-hill-2" />
    </span>
  )
}
