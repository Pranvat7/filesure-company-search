// Package the same static build for review from a local file, without a server.
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const read = path => readFileSync(join('dist', path), 'utf8')
const embed = (path, mime) =>
  'data:' + mime + ';base64,' + readFileSync(join('dist', path)).toString('base64')

const html = read('index.html')
const styleTag = /<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/
const scriptTag = /<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/
const style = read(html.match(styleTag)[1]).replace(/url\(['"]?\.\/([^'")]+\.woff2)['"]?\)/g,
  (_, font) => 'url(' + embed('assets/' + font, 'font/woff2') + ')')
const app = read(html.match(scriptTag)[1]).replaceAll(/<\/script/gi, '<\\/script')
const notices = read('THIRD-PARTY-NOTICES.txt').replaceAll('&', '&amp;').replaceAll('<', '&lt;')

let output = html
  .replace(styleTag, () => '<style>' + style + '</style>')
  .replace(scriptTag, () => '<script type="module">' + app + '</script>')
  .replace('</body>', () => '<pre hidden>' + notices + '</pre></body>')

// fetch() accepts a data URL, so CSV validation and search stay identical.
for (const [file, mime] of [
  ['mark.svg', 'image/svg+xml'],
  ['mumbai.webp', 'image/webp'],
  ['companies.csv', 'text/csv'],
]) {
  if (!output.includes('./' + file)) throw Error('Missing asset reference for ' + file)
  output = output.replaceAll('./' + file, embed(file, mime))
}
writeFileSync('FileSure.html', output)
