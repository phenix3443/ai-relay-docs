// Mechanical SEO checks on the built site (run after `npm run build`).
import { readFileSync, statSync } from 'node:fs'
import assert from 'node:assert/strict'

const dist = new URL('../docs/.vitepress/dist/', import.meta.url)
const site = 'https://relay.panghuli.tech/docs/'
const read = (path) => readFileSync(new URL(path, dist), 'utf8')
const all = (html, re) => [...html.matchAll(re)].map((m) => m[1])

const urls = all(read('sitemap.xml'), /<loc>([^<]+)<\/loc>/g)
assert.ok(urls.length >= 8, `sitemap has only ${urls.length} URLs`)
assert.ok(urls.includes(site))

const titles = new Set()
const descriptions = new Set()
for (const url of urls) {
  assert.ok(url.startsWith(site), `${url} is outside ${site}`)
  const path = url.slice(site.length)
  const html = read(path === '' ? 'index.html' : `${path}.html`)
  assert.deepEqual(all(html, /<link rel="canonical" href="([^"]*)"/g), [url], `${url}: canonical`)
  assert.equal(all(html, /<h1[ >]()/g).length, 1, `${url}: h1 count`)
  assert.doesNotMatch(html, /name="robots" content="[^"]*noindex/, `${url}: noindex`)
  const [title] = all(html, /<title>([^<]*)<\/title>/g)
  const [description] = all(html, /<meta name="description" content="([^"]*)"/g)
  assert.ok(!titles.has(title), `${url}: duplicate title ${title}`)
  assert.ok(!descriptions.has(description), `${url}: duplicate description`)
  titles.add(title)
  descriptions.add(description)
  assert.deepEqual(all(html, /<meta property="og:url" content="([^"]*)"/g), [url])
  assert.deepEqual(all(html, /<meta property="og:image" content="([^"]*)"/g), [`${site}og.png`])
  const types = all(html, /<script type="application\/ld\+json">([^<]*)<\/script>/g).map((s) => JSON.parse(s)['@type'])
  assert.deepEqual(types, [path === '' ? 'WebSite' : 'BreadcrumbList'], `${url}: JSON-LD`)
}

const notFound = read('404.html')
assert.match(notFound, /name="robots" content="noindex"/)
assert.ok(statSync(new URL('og.png', dist)).size < 200_000, 'og.png too large')
console.log(`SEO checks passed for ${urls.length} pages`)
