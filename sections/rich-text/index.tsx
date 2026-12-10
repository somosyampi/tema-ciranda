import { Actions, Block, Marked, Rich, type Props } from '../../src/shared'

export default function RichTextSection({ settings, store }: Props) {
  return (
    <Block settings={settings} name="rich-text">
      <div className="rich-text-body wrap" data-align={settings.align} data-width={settings.width} data-size={settings.size}>
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        {settings.title && (
          <h2>
            <Marked text={settings.title} mark={settings.title_mark} />
          </h2>
        )}
        <Rich value={settings.text} />
        <Actions settings={settings} store={store} />
      </div>
    </Block>
  )
}
