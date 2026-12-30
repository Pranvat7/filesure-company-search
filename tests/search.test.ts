import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { formatCapital, parseCompanies } from '../src/lib/companies'
import { buildIndex, defaults, refine, search } from '../src/lib/search'

const csv = readFileSync('public/companies.csv', 'utf8')
const records = parseCompanies(csv)
const index = buildIndex(records)
const find = (query: string) => search(index, query)
const quillon = 'U91543WB1991PTC100411'

describe('directory', () => {
  it('retains all distinct CINs, duplicate names and optional former names', () => {
    expect(records).toHaveLength(600)
    expect(new Set(records.map(c => c.name)).size).toBe(424)
    expect(records.filter(c => c.oldName)).toHaveLength(90)
    expect(formatCapital(14200000)).toBe('₹1,42,00,000')
  })
  it('rejects duplicate numbers and invalid responses', () => {
    expect(() => parseCompanies(csv + '\n' + csv.split('\n')[1])).toThrow()
    expect(() => parseCompanies('<html>')).toThrow()
  })
})

describe('ranking and filtering', () => {
  it('ranks all five exact names ahead of variants, ignoring case and legal suffix abbreviations', () => {
    const exact = 'Manthan Logistics Private Limited'
    for (const input of [exact, '  manthan   LOGISTICS pvt. ltd. ']) {
      expect(find(input).slice(0, 5).map(r => r.company.name)).toEqual(Array(5).fill(exact))
    }
  })
  it.each(['Manthan Logistcs', 'Manhtan Logistics', 'manthn logistcs', 'ManthanLogistics', 'ManthanLogistcs', 'logistics manthan'])(
    'matches "%s" across distinct companies', value => {
      const hits = find(value)
      expect(hits.filter(r => r.company.name === 'Manthan Logistics Private Limited')).toHaveLength(5)
      expect(hits.every(r => r.company.name.startsWith('Manthan Logistics'))).toBe(true)
    })
  it('surfaces both former names and the current name with equivalent suffixes', () => {
    const hits = find('Lotusfield Healthcare Pvt Ltd')
    expect(hits.filter(r => r.source === 'former')).toHaveLength(2)
    expect(hits.some(r => r.company.cin === 'U90022DL2017PTC126578')).toBe(true)
  })
  it.each(['everline foods', 'Everlien Foods Pvt. Ltd.', 'everline foodz', 'EverlineFods'])(
    'explains a match for a previous name "%s"', value => {
      expect(find(value)[0]).toMatchObject({ source: 'former', company: { cin: quillon } })
    })
  it('matches CINs with punctuation, lowercase, prefixes and numeric fragments', () => {
    for (const query of [quillon, 'CIN: u91543 wb1991ptc-100411', '100411', 'u91543wb']) {
      expect(find(query)).toMatchObject([{ source: 'cin', approximate: false, company: { cin: quillon } }])
    }
  })
  it.each(['U91543WB1991PTC100412', 'U91543WB1991PTC10041', 'U91534WB1991PTC100411', 'U91543WB1991PTC1000411'])(
    'labels one-edit CIN %s as a possible match', value => {
      expect(find(value)).toMatchObject([{ source: 'cin', approximate: true, company: { cin: quillon } }])
    })
  it('rejects misleading, very long or punctuation-only input and handles whitespace', () => {
    for (const query of ['zzzz Private Limited', '!!!', 'U91543WB1991PTC100499', 'xyzabcdef123456', 'x'.repeat(10000)]) {
      expect(find(query)).toEqual([])
    }
    expect(find('    ')).toHaveLength(600)
  })
  it('keeps the two Telangana companies distinct after combining filters', () => {
    const hits = refine(find('manthan logistics'), { state: 'Telangana', status: 'Active', sort: 'Newest first' })
    expect(hits.map(r => r.company.cin)).toEqual(['U98736TG2000PTC157129', 'U16488TG1997PTC100685'])
  })
  it('sorts without mutating the original result order', () => {
    const matches = find('')
    const sorted = refine(matches, { ...defaults, sort: 'Highest capital' })
    expect(sorted[0].company.capital).toBe(Math.max(...records.map(r => r.capital)))
    expect(matches[0].company).toBe(records[0])
  })
})
