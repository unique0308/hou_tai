export const products = [
  'Coin Merge',
  'Puzzle Hero',
  'Wonder Slots',
  'Idle Carnival',
  'Magic Blast',
]

export const columns = [
  { prop: 'date', label: '日期', width: 84, fixed: 'left', sortable: true },
  { prop: 'cost', label: '花费', width: 86, align: 'right', sortable: true },
  { prop: 'install', label: '安装', width: 76, align: 'right', sortable: true },
  { prop: 'ecpi', label: 'eCPI', width: 72, align: 'right', sortable: true },
  { prop: 'organicRate', label: '自然安装率', width: 92, align: 'right', sortable: true },
  { prop: 'reattribute', label: '再归因', width: 72, align: 'right', sortable: true },
  { prop: 'd0Arpu', label: 'D0 激励IPU', width: 86, align: 'right', sortable: true },
  { prop: 'd0Ecpm', label: 'D0 激励eCPM', width: 92, align: 'right', sortable: true },
  { prop: 'd0InterIpu', label: 'D0 插屏IPU', width: 92, align: 'right', sortable: true },
  { prop: 'd0InterEcpm', label: 'D0 插屏eCPM', width: 96, align: 'right', sortable: true },
  { prop: 'd0PayRate', label: 'D0 累计付费率', width: 104, align: 'right', sortable: true },
  { prop: 'd0Ltv', label: 'D0 广告LTV', width: 90, align: 'right', sortable: true },
  { prop: 'd0InappLtv', label: 'D0 内购LTV', width: 90, align: 'right', sortable: true },
  { prop: 'd0Roas', label: 'D0 总ROAS', width: 92, align: 'right', sortable: true },
  { prop: 'd1Retain', label: 'D1 留存率', width: 92, align: 'right', sortable: true },
  { prop: 'd3Roas', label: 'D3 总ROAS', width: 92, align: 'right', sortable: true },
  { prop: 'd7Roas', label: 'D7 总ROAS', width: 92, align: 'right', sortable: true },
]

const dates = ['2026-05-06', '2026-05-05', '2026-05-04', '2026-05-03', '2026-05-02', '2026-05-01', '2026-04-30']

const base = [
  [117203.11, 85777, 1.3664, 21.56, 5226, 0, 0, 0, 0, 0.28, 0.1857, 0.0241, 16.29, 4.48, 19.72, 28.66],
  [183990.55, 93596, 1.9658, 20.66, 5459, 1.96, 52.85, 2.84, 33.86, 0.29, 0.2034, 0.0237, 12.23, 33.93, 18.81, 31.47],
  [200056.37, 96535, 2.0724, 21.63, 5242, 1.94, 54.58, 3.2, 36.3, 0.32, 0.2255, 0.0276, 12.88, 35.2, 19.4, 32.08],
  [234404.97, 118611, 1.9762, 21.9, 6494, 2.04, 53.32, 3.44, 31.86, 0.32, 0.2202, 0.0306, 13.39, 33.89, 18.93, 31.92],
  [183812.36, 116971, 1.5714, 23.17, 5715, 1.98, 44.35, 3.54, 21.66, 0.26, 0.1693, 0.0216, 12.75, 37.32, 18.58, 30.36],
  [194815.32, 142104, 1.3709, 19.76, 5994, 1.76, 38.01, 4.59, 14.34, 0.2, 0.1342, 0.0162, 11.43, 40.84, 17.72, 28.9],
  [185962.91, 106352, 1.7486, 19.89, 5664, 1.87, 42.31, 3.14, 27.9, 0.28, 0.1671, 0.0226, 11.43, 36.51, 18.11, 30.42],
]

const props = columns.slice(1).map((column) => column.prop)

export function makeRows(seed = 0) {
  return dates.map((date, rowIndex) => {
    const factor = 1 + seed * 0.035 + rowIndex * 0.004
    const row = { date }
    props.forEach((prop, index) => {
      const value = base[rowIndex][index] * factor
      row[prop] = formatValue(prop, value)
    })
    return row
  })
}

export function makeSummary(rows) {
  const summary = { date: '合计' }
  props.forEach((prop) => {
    const total = rows.reduce((sum, row) => sum + toNumber(row[prop]), 0)
    summary[prop] = formatValue(prop, prop === 'ecpi' ? total / rows.length : total)
  })
  summary.organicRate = '21.19%'
  summary.d0Roas = '12.74%'
  summary.d1Retain = '32.90%'
  return summary
}

function formatValue(prop, value) {
  if (prop.includes('Rate') || prop.includes('Roas') || prop === 'd1Retain') return `${value.toFixed(2)}%`
  if (prop === 'cost') return value.toFixed(2)
  if (prop === 'ecpi' || prop.includes('Ltv')) return value.toFixed(4)
  if (prop.includes('Ecpm') || prop.includes('Ipu')) return value.toFixed(2)
  return Math.round(value).toString()
}

function toNumber(value) {
  return Number(String(value).replace('%', '')) || 0
}
