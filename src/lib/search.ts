import type { Company } from './companies'

export const QUERY_LIMIT = 120
export const sortOptions = ['Relevance', 'Name A–Z', 'Newest first', 'Oldest first', 'Highest capital'] as const
export type Sort = typeof sortOptions[number]
export type Filters = { state: string; status: string; sort: Sort }
export const defaults: Filters = { state: '', status: '', sort: 'Relevance' }
export type Result = {
  company: Company
  source: 'name' | 'former' | 'cin'
  approximate: boolean
  rank: number
}

function clean(value: string) {
  return value.normalize('NFKC').toLowerCase()
    .replace(/[.']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

function nameKey(value: string) {
  const literal = clean(value)
  const expanded = literal.replace(/pvt\s*ltd$/, 'private limited')
    .replace(/\bpvt\b/g, 'private').replace(/\bltd\b/g, 'limited')
  return { literal, expanded, words: expanded.split(' '), compact: expanded.replaceAll(' ', '') }
}

type NameKey = ReturnType<typeof nameKey>

export function buildIndex(companies: Company[]) {
  return companies.map(company => ({
    company,
    cin: company.cin.toLowerCase(),
    name: nameKey(company.name),
    former: company.oldName ? nameKey(company.oldName) : undefined,
  }))
}

// Optimal string alignment distance. An adjacent swap counts as one typo.
// Only the preceding two rows are needed to handle a transposition.
function distance(a: string, b: string, limit: number) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  let before = prev
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    let best = i
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + Number(a[i - 1] !== b[j - 1]))
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        row[j] = Math.min(row[j], before[j - 2] + 1)
      }
      best = Math.min(best, row[j])
    }
    if (best > limit) return limit + 1
    before = prev
    prev = row
  }
  return prev[b.length]
}

const FUZZY = 10
function nameRank(field: NameKey, query: NameKey): number {
  if (field.literal === query.literal) return 0
  if (field.compact === query.compact) return 1
  if (field.expanded.startsWith(query.expanded)) return 2
  if (field.compact.startsWith(query.compact)) return 3
  if (field.expanded.includes(' ' + query.expanded)) return 4
  if (query.compact.length >= 3 && field.compact.includes(query.compact)) return 5

  // A missing space can merge two words, e.g. "ManthanLogistcs".
  // Compare at word boundaries so a shared few letters cannot match a long query.
  if (query.compact.length >= 7 && query.words.length < field.words.length) {
    let prefix = field.words[0]
    for (let i = 1; i < field.words.length; i++) {
      prefix += field.words[i]
      if (prefix.length > query.compact.length + 2) break
      if (i + 1 <= query.words.length) continue
      const edits = distance(prefix, query.compact, 2)
      if (edits <= 2) return FUZZY + edits
    }
  }

  // Require each term to match a distinct word. Common suffixes alone must
  // never turn a misspelt or unrelated company into a confident match.
  if (query.words.length > field.words.length) return Infinity
  const available = [...field.words]
  let edits = 0
  for (const term of query.words) {
    let index = available.indexOf(term)
    if (index < 0) index = available.findIndex(word => word.startsWith(term))
    if (index < 0) {
      if (term.length < 3) return Infinity
      const budget = Math.min(2 - edits, term.length >= 7 ? 2 : 1)
      if (!budget) return Infinity
      let best = budget + 1
      available.forEach((word, i) => {
        const cost = distance(term, word, budget)
        if (cost < best) {
          best = cost
          index = i
        }
      })
      if (index < 0) return Infinity
      edits += best
    }
    available.splice(index, 1)
  }
  return edits ? FUZZY + edits + available.length / 10 : 6
}

function cinRank(cin: string, query: string) {
  if (cin === query) return 0
  // A truncated full CIN can also be a typing error. Never silently correct it.
  if (query.length < cin.length - 1 && cin.includes(query)) return 2
  return distance(cin, query, 1) <= 1 ? FUZZY : Infinity
}

export function search(index: ReturnType<typeof buildIndex>, input: string): Result[] {
  const value = input.trim()
  if (value.length > QUERY_LIMIT) return []
  const query = nameKey(value)
  if (value && !query.compact) return []
  const number = /\d/.test(query.compact) ? query.compact.replace(/^cin/, '') : ''
  const results: Result[] = []
  for (const item of index) {
    let source: Result['source'] = 'name'
    let rank = 0
    if (number) {
      rank = cinRank(item.cin, number)
      source = 'cin'
    } else if (value) {
      rank = nameRank(item.name, query)
      if (item.former) {
        const former = nameRank(item.former, query)
        if (former < rank) {
          rank = former
          source = 'former'
        }
      }
    }
    if (Number.isFinite(rank)) results.push({ company: item.company, source, rank, approximate: rank >= FUZZY })
  }
  // Preserve CSV order on ties. Prefer today's name for equally good matches.
  return results.sort((a, b) => a.rank - b.rank || Number(a.source === 'former') - Number(b.source === 'former'))
}

export function refine(results: Result[], { state, status, sort }: Filters) {
  const filtered = results.filter(({ company }) =>
    (!state || company.state === state) && (!status || company.status === status))
  if (sort === 'Relevance') return filtered
  return filtered.sort(({ company: a }, { company: b }) => {
    switch (sort) {
      case 'Name A–Z': return a.name.localeCompare(b.name, 'en')
      case 'Newest first': return b.incorporated.localeCompare(a.incorporated)
      case 'Oldest first': return a.incorporated.localeCompare(b.incorporated)
      case 'Highest capital': return b.capital - a.capital
    }
  })
}
