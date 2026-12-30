import Papa from 'papaparse'

export type Company = {
  cin: string
  name: string
  oldName: string
  state: string
  incorporated: string
  status: string
  capital: number
}

const columns = ['company_number', 'name', 'old_name', 'state', 'incorporated', 'status', 'paid_up_capital_inr'] as const
type Row = Record<typeof columns[number], string>

export function parseCompanies(csv: string): Company[] {
  const { data, errors, meta } = Papa.parse<Row>(csv, {
    header: true,
    skipEmptyLines: 'greedy',
    transform: value => value.trim(),
  })
  if (!data.length || errors.length || columns.some(key => !meta.fields?.includes(key))) {
    throw new Error('Invalid company directory format')
  }

  const seen = new Set<string>()
  return data.map(row => {
    const { company_number: cin, name, old_name: oldName, state, incorporated, status } = row
    const capital = Number(row.paid_up_capital_inr)
    const date = new Date(incorporated)
    if (!cin || seen.has(cin) || !name || !state || !status ||
        !row.paid_up_capital_inr || !Number.isSafeInteger(capital) || capital < 0 ||
        !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== incorporated) {
      throw new Error('Invalid or duplicate record in company directory')
    }
    seen.add(cin)
    return { cin, name, oldName, state, incorporated, status, capital }
  })
}

export async function loadCompanies(signal: AbortSignal) {
  const response = await fetch(import.meta.env.BASE_URL + 'companies.csv', { signal })
  if (!response.ok) throw new Error('Company directory unavailable')
  return parseCompanies(await response.text())
}

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC',
})
const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
})

export const formatDate = (iso: string) => dateFormatter.format(new Date(iso))
export const formatCapital = (amount: number) => currency.format(amount)
