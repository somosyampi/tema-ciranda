import { Crumbs } from '@useyampi/store-components/crumbs'
import { Prose } from '@useyampi/store-components/prose'
import { Doodle, type Props } from '../../src/shared'

export default function PageContent({ model }: Props) {
  return (
    model.page === 'content' && (
      <article className="article wrap">
        <header className="article-head">
          <Crumbs trail={[]} current={model.content.name} siteUrl={model.siteUrl} />
          <h1>{model.content.name}</h1>
          <Doodle name="cloud" className="article-cloud" />
        </header>
        <Prose html={model.content.html} level={2} />
      </article>
    )
  )
}
