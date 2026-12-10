import { Block, Icon, Intro, type Props, type Settings } from '../../src/shared'

const COLUMNS = [
  ['size', 'col_size', 'Tamanho'],
  ['age', 'col_age', 'Idade'],
  ['height', 'col_height', 'Altura'],
  ['weight', 'col_weight', 'Peso'],
] as const

export const SIZE_GUIDE_ID = 'guia-de-tamanhos'

export function SizeTable({ settings }: { settings: Settings }) {
  const rows = (settings.rows as Settings[]).filter((row) => row.size)
  const columns = COLUMNS.filter(([key]) => rows.some((row) => row[key]))
  if (!rows.length) return null

  return (
    <div className="size-table-wrap" tabIndex={0} role="region" aria-label={settings.title || 'Tabela de tamanhos'}>
      <table className="size-table">
        <thead>
          <tr>
            {columns.map(([key, label, fallback]) => (
              <th key={key} scope="col">
                {settings[label] || fallback}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {columns.map(([key], column) =>
                column === 0 ? (
                  <th key={key} scope="row">
                    <span>{row[key]}</span>
                  </th>
                ) : (
                  <td key={key}>{row[key] || '—'}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function SizeGuide({ settings }: Props) {
  if (!(settings.rows as Settings[]).some((row) => row.size)) return null

  return (
    <Block settings={settings} name="size-guide" id="tamanhos">
      <div className="wrap size-guide-box" data-layout={settings.layout || 'side'}>
        <div className="size-guide-intro">
          <span className="size-guide-icon" aria-hidden="true">
            <Icon name="ruler" />
          </span>
          <Intro settings={settings} />
          {settings.tip && (
            <p className="size-tip">
              <Icon name="sparkle" />
              {settings.tip}
            </p>
          )}
        </div>
        <SizeTable settings={settings} />
      </div>
    </Block>
  )
}
