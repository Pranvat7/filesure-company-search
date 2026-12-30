// Exhaustive retrieval checks for this fixture. Ranking and false positives
// have separate tests in search.test.ts.
import { readFileSync } from 'node:fs'
import { parseCompanies } from '../src/lib/companies.ts'
import { buildIndex, search } from '../src/lib/search.ts'

const companies = parseCompanies(readFileSync('public/companies.csv', 'utf8'))
const index = buildIndex(companies)
let checks = 0
let failures = 0

function check(company, query, exact = false) {
  const hits = search(index, query)
  checks++
  if (!hits.some(r => r.company.cin === company.cin && (!exact || !r.approximate))) {
    failures++
    console.error('Missing result', { query, cin: company.cin, exact })
  }
}

for (const company of companies) {
  const { cin, name, oldName } = company
  check(company, cin, true)
  check(company, cin.slice(0, -1) + ((Number(cin.at(-1)) + 1) % 10))
  for (const text of [name, oldName].filter(Boolean)) {
    check(company, text, true)
    check(company, text.slice(0, 2) + text.slice(3))
    check(company, text.slice(0, 2) + text[3] + text[2] + text.slice(4))
    check(company, text.split(' ').slice(0, 2).join('').slice(1))
  }
}

console.log(`${checks - failures} of ${checks} queries included the expected company.`)
if (failures) process.exitCode = 1
