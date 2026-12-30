import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Bookmark, CircleHelp, CircleAlert, Info, LoaderCircle, Search, SearchX, X } from 'lucide-react'
import { CompanyDetail, CompanyRow, Dialog } from './components/Company'
import { FiltersBar, PAGE_SIZE, Pagination, SearchTips } from './components/Controls'
import { loadCompanies, type Company } from './lib/companies'
import { buildIndex, defaults, QUERY_LIMIT, refine, search, type Filters } from './lib/search'
import { useSaved } from './useSaved'

export function App() {
  const [companies, setCompanies] = useState<Company[]>([])
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState<Filters>(defaults)
  const [current, setCurrent] = useState(1)
  const [savedOnly, setSavedOnly] = useState(false)
  const [modal, setModal] = useState<Company | 'tips' | null>(null)
  const { saved, temporary, toggle } = useSaved()
  const input = useRef<HTMLInputElement>(null)
  const results = useRef<HTMLElement>(null)

  useEffect(() => {
    const controller = new AbortController()
    loadCompanies(controller.signal).then(setCompanies).catch(() => {
      if (!controller.signal.aborted) setFailed(true)
    })
    return () => controller.abort()
  }, [attempt])

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key !== '/' || event.ctrlKey || event.altKey || event.metaKey || modal ||
          event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement) return
      event.preventDefault()
      input.current?.focus()
      input.current?.select()
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [modal])

  const { index, states, statuses } = useMemo(() => ({
    index: buildIndex(companies),
    states: [...new Set(companies.map(c => c.state))].sort(),
    statuses: [...new Set(companies.map(c => c.status))].sort(),
  }), [companies])
  const savedIndex = useMemo(() => index.filter(row => saved.has(row.company.cin)), [index, saved])
  const matches = useMemo(() => search(savedOnly ? savedIndex : index, query), [index, query, savedOnly, savedIndex])
  const rows = useMemo(() => refine(matches, filters), [matches, filters])
  const page = Math.min(current, Math.max(1, Math.ceil(rows.length / PAGE_SIZE)))
  const visible = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const tooLong = query.trim().length > QUERY_LIMIT
  const filtered = !!(filters.state || filters.status)
  const loading = !failed && !companies.length
  const title = savedOnly ? 'Saved companies' : query.trim() || filtered ? 'Search results' : 'All companies'
  const possibleCin = rows.some(row => row.source === 'cin' && row.approximate)
  const similarNames = rows.length > 0 && rows.every(row => row.approximate) && !possibleCin

  function changeQuery(text: string) {
    setQuery(text)
    setCurrent(1)
  }
  function changeFilters(next: Filters) {
    setFilters(next)
    setCurrent(1)
  }
  function showCollection(savedView: boolean, text = '') {
    setSavedOnly(savedView)
    changeFilters(defaults)
    changeQuery(text)
    setModal(null)
    window.scrollTo(0, 0)
  }
  function focusResults() {
    results.current?.focus({ preventScroll: true })
    results.current?.scrollIntoView({ block: 'start' })
  }
  function clearSearch() {
    changeQuery('')
    input.current?.focus()
  }

  function emptyState() {
    if (failed) return <div role="alert">
      <CircleAlert /><h3>Couldn’t load the company directory</h3>
      <p>Check your connection and try again.</p>
      <button className="primary" onClick={() => { setFailed(false); setAttempt(attempt + 1) }}>Retry</button>
    </div>
    if (loading) return <div role="status"><LoaderCircle className="animate-spin" />Loading companies…</div>
    if (savedOnly && !savedIndex.length) return <div>
      <Bookmark /><h3>No saved companies yet</h3><p>Use the bookmark next to a company to save it here.</p>
      <button className="primary" onClick={() => showCollection(false)}>Browse companies</button>
    </div>
    if (tooLong) return <div>
      <SearchX /><h3>Search is too long</h3>
      <p>Try a shorter name or CIN using up to {QUERY_LIMIT} characters.</p>
      <button className="primary" onClick={clearSearch}>Clear search</button>
    </div>
    return <div>
      <SearchX /><h3>No companies found</h3>
      <p>{matches.length ? 'There are matches outside your selected filters. Try clearing the filters.'
        : 'Check the spelling, try fewer words or search by CIN.'}</p>
      <div className="flex items-center justify-center flex-wrap gap-3">
        {filtered && <button className="primary" onClick={() => changeFilters({ ...filters, state: '', status: '' })}>Reset filters</button>}
        {query.trim() && <button className={filtered ? 'secondary' : 'primary'} onClick={clearSearch}>Clear search</button>}
        {savedOnly && <button className="secondary" onClick={() => showCollection(false, query)}>Search all companies</button>}
      </div>
    </div>
  }

  return (
    <>
      <header className="topbar">
        <div className="wrap flex items-center justify-between h-full">
          <a href="./" className="brand inline-flex items-center" aria-label="FileSure home"
            onClick={event => { event.preventDefault(); showCollection(false) }}>
            <img src="./mark.svg" alt="" width="31" height="35" />FileSure
          </a>
          <nav className="tools flex items-center" aria-label="Directory tools">
            <button onClick={() => showCollection(!savedOnly)} aria-pressed={savedOnly} title="Saved companies">
              <Bookmark size={18} fill={savedOnly ? 'currentColor' : 'none'} />
              <span>Saved<span className="wide"> companies</span></span>
              {savedIndex.length > 0 && <span className="saved-count">{savedIndex.length}</span>}
            </button>
            <span className="separator" aria-hidden="true" />
            <button onClick={() => setModal('tips')} aria-label="Search tips">
              <CircleHelp size={18} /><span className="tips-text">Search tips</span>
            </button>
          </nav>
        </div>
      </header>
      <main>
        <section className="hero">
          <img className="skyline" src="./mumbai.webp" alt="" fetchPriority="high" width="2172" height="724" />
          <div className="wrap relative">
            <h1>Company Search</h1>
            <p>Find Indian companies by name, former name or CIN.</p>
            <form role="search" className="searchbox flex items-center" onSubmit={e => {
              e.preventDefault()
              setCurrent(1)
              input.current?.blur()
              results.current?.focus({ preventScroll: true })
              if ((results.current?.getBoundingClientRect().top ?? 0) > window.innerHeight - 180) focusResults()
            }}>
              <Search className="lens shrink-0" size={22} />
              <input aria-label="Search companies" ref={input} type="search" autoComplete="off" spellCheck={false}
                placeholder={savedOnly ? 'Search saved companies' : 'Enter company name or CIN'}
                value={query} onChange={e => changeQuery(e.target.value)}
                onKeyDown={e => { if (e.key === 'Escape') clearSearch() }} />
              {query ? <button className="icon-btn" type="button" aria-label="Clear search field" onClick={clearSearch}>
                <X size={18} />
              </button> : <kbd aria-hidden="true">/</kbd>}
              <button className="primary" type="submit">Search</button>
            </form>
          </div>
        </section>

        <section className="wrap results" ref={results} tabIndex={-1} aria-labelledby="result-title">
          {savedOnly && <button className="back inline-flex items-center gap-1.5" onClick={() => showCollection(false)}>
            <ArrowLeft size={15} /> All companies
          </button>}
          <div className="toolbar flex items-center justify-between">
            <h2 id="result-title" aria-live="polite" aria-atomic="true">{title}
              {!!companies.length && <span className="count">{rows.length}</span>}
            </h2>
            <FiltersBar states={states} statuses={statuses} filters={filters} update={changeFilters} />
          </div>
          {savedOnly && <p className="storage-message">{temporary ? 'Browser storage is unavailable. Saved until you close this page.' : 'Saved in this browser on this device.'}</p>}
          {(possibleCin || similarNames) && <p className="notice" role="status">
            <Info size={17} className="shrink-0" />
            {possibleCin ? 'Possible CIN match. The number differs from your search. Check the full CIN before using it.'
              : 'Showing similar names. Check the company number to confirm a match.'}
          </p>}
          {rows.length ? (
            <div className="table-shell">
              <table aria-label="Company records">
                <thead><tr>
                  <th scope="col">Company name</th><th scope="col">State</th>
                  <th scope="col">Status</th><th scope="col">Incorporated</th>
                  <th scope="col">Paid-up capital</th><th scope="col"><span className="sr-only">Actions</span></th>
                </tr></thead>
                <tbody>
                  {visible.map(row => <CompanyRow key={row.company.cin} result={row} query={query}
                    saved={saved.has(row.company.cin)} onSave={() => toggle(row.company.cin)}
                    onDetails={() => setModal(row.company)} />)}
                </tbody>
              </table>
              <Pagination page={page} count={rows.length} go={n => { setCurrent(n); focusResults() }} />
            </div>
          ) : <div className="empty">{emptyState()}</div>}
        </section>
      </main>
      <footer className="wrap">FileSure <span>·</span> Sample company directory <span>·</span> Fictional data</footer>
      {modal && <Dialog onClose={() => setModal(null)}>
        {modal === 'tips' ? <SearchTips tryQuery={value => showCollection(false, value)} />
          : <CompanyDetail company={modal} onSave={() => toggle(modal.cin)} saved={saved.has(modal.cin)} />}
      </Dialog>}
    </>
  )
}
