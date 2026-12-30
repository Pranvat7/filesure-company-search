import { ArrowDownUp, ChevronDown, ChevronLeft, ChevronRight, CircleDot, MapPin, Search, X, type LucideIcon } from 'lucide-react'
import { defaults, sortOptions, type Filters } from '../lib/search'

function Select<T extends string>({ label, icon: Icon, placeholder, value, options, change }: {
  label: string; icon: LucideIcon; placeholder?: string; value: T; options: readonly T[]; change: (value: T) => void
}) {
  const active = value && value !== defaults.sort
  return (
    <label className={`dropdown ${active ? 'selected' : ''}`}>
      <Icon size={16} /><span>{value || placeholder}</span><ChevronDown size={15} />
      <select aria-label={label} value={value} onChange={e => change(e.currentTarget.value as T)}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(option => <option key={option}>{option}</option>)}
      </select>
    </label>
  )
}

export function FiltersBar({ states, statuses, filters, update }: {
  states: string[]; statuses: string[]; filters: Filters; update: (value: Filters) => void
}) {
  return (
    <div className="filters flex items-center">
      {(filters.state || filters.status) && <button className="reset" onClick={() => update({ ...defaults, sort: filters.sort })}>
        <X size={14} /> Clear filters
      </button>}
      <Select label="State" placeholder="All states" icon={MapPin} options={states}
        value={filters.state} change={state => update({ ...filters, state })} />
      <Select label="Status" placeholder="All statuses" icon={CircleDot} options={statuses}
        value={filters.status} change={status => update({ ...filters, status })} />
      <span className="separator" aria-hidden="true" />
      <Select label="Sort by" icon={ArrowDownUp} options={sortOptions}
        value={filters.sort} change={sort => update({ ...filters, sort })} />
    </div>
  )
}

export const PAGE_SIZE = 10

export function Pagination({ page, count, go }: {
  page: number; count: number; go: (n: number) => void
}) {
  const last = Math.ceil(count / PAGE_SIZE)
  if (last < 2) return null
  const pages = Array.from({ length: last }, (_, i) => i + 1)
    .filter(n => n === 1 || n === last || Math.abs(n - page) <= 1 || (page < 3 && n <= 3) || (page > last - 2 && n >= last - 2))
  return (
    <nav className="pagination" aria-label="Result pages">
      <p>Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, count)} of {count} companies</p>
      <div className="flex items-center gap-1">
        <button disabled={page === 1} aria-label="Previous page" onClick={() => go(page - 1)}><ChevronLeft size={16} /></button>
        {pages.map((n, i) => (
          <span key={n} className="flex items-center">
            {n - pages[i - 1] > 1 && <span className="ellipsis">…</span>}
            <button aria-label={'Page ' + n} aria-current={n === page ? 'page' : undefined} onClick={() => go(n)}>{n}</button>
          </span>
        ))}
        <button disabled={page === last} aria-label="Next page" onClick={() => go(page + 1)}><ChevronRight size={16} /></button>
      </div>
    </nav>
  )
}

const tips = [
  ['Company name', 'Type part of a name, even with a typo.', 'Manthan Logistcs'],
  ['Former name', 'Find the current company under a previous name.', 'Everline Foods'],
  ['Company number (CIN)', 'Use a full Corporate Identity Number or its last six digits.', 'U91543WB1991PTC100411'],
]
export function SearchTips({ tryQuery }: { tryQuery: (query: string) => void }) {
  return (
    <>
      <h2 id="dialog-title" className="tips-title">Search tips</h2>
      <p>Choose an example to try it in the full directory.</p>
      {tips.map(([title, text, query]) => (
        <div key={title} className="tip">
          <h3>{title}</h3><p>{text}</p>
          <button onClick={() => tryQuery(query)}><Search size={15} />{query}</button>
        </div>
      ))}
      <p className="tip-end">For companies with similar names, check the CIN and incorporation date before choosing one.</p>
    </>
  )
}
