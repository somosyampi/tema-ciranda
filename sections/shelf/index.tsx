import type { CollectionValue } from '@useyampi/storefront-core/model'
import { ExampleProducts, Products } from '../../src/card'
import { Block, Hint, Intro, More, type Props, type Settings } from '../../src/shared'

type Tab = { label: string; collection: CollectionValue | null }

export default function Shelf({ id, settings, model, preview }: Props) {
  const columns = Number(settings.columns) || 4
  const mobile = Number(settings.columns_mobile) || 2
  const tabs = (settings.tabs as Settings[]).flatMap((tab): Tab[] => (tab.collection?.products.length ? [{ label: tab.label || tab.collection.name, collection: tab.collection }] : []))

  if (!tabs.length)
    return (
      preview && (
        <Block settings={settings} name="shelf">
          <div className="wrap">
            <Intro settings={{ ...settings, title: settings.title || 'Vitrine com abas' }} />
            <ExampleProducts model={model} columns={columns} count={columns} />
            <Hint>Escolha uma coleção em cada aba para mostrar os produtos dela.</Hint>
          </div>
        </Block>
      )
    )

  const panel = (tab: Tab) => (
    <>
      <Products products={tab.collection!.products} model={model} layout={settings.layout} columns={columns} mobile={mobile} />
      {settings.link_label && (
        <p className="shelf-more">
          <More href={`/colecao/${tab.collection!.slug}`} label={settings.link_label} />
        </p>
      )}
    </>
  )

  return (
    <Block settings={settings} name="shelf">
      <div className="wrap">
        <Intro settings={settings} center={settings.align === 'center'} />
        {tabs.length === 1 ? (
          panel(tabs[0])
        ) : (
          <div className="shelf-tabs" data-align={settings.align}>
            {tabs.map((_, index) => (
              <input key={index} type="radio" name={`aba-${id}`} id={`aba-${id}-${index}`} className="shelf-radio" defaultChecked={index === 0} />
            ))}
            <div className="shelf-labels">
              {tabs.map((tab, index) => (
                <label key={index} htmlFor={`aba-${id}-${index}`}>
                  {tab.label}
                </label>
              ))}
            </div>
            {tabs.map((tab, index) => (
              <div key={index} className="shelf-panel" data-tab={index}>
                {panel(tab)}
              </div>
            ))}
          </div>
        )}
      </div>
    </Block>
  )
}
