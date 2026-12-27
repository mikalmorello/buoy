import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import '../build.mjs'

const dist = new URL('../dist/', import.meta.url)
const html = readFileSync(new URL('index.html', dist), 'utf8')
const css = readFileSync(new URL('css/buoy.css', dist), 'utf8')

test('page has the guide sections', () => {
  for (const title of ['Accessing DigitalOcean', 'Troubleshooting DigitalOcean', 'Still not working?']) {
    assert.ok(html.includes(title), title)
  }
})

test('every local file the page uses exists and is linked relatively', () => {
  const fromHtml = [...html.matchAll(/(?:src|href)="(?!https:)([^"]+)"/g)].map((m) => new URL(m[1], new URL('index.html', dist)))
  const fromCss = [...css.matchAll(/url\(["']?([^"')]+)/g)].map((m) => new URL(m[1], new URL('css/buoy.css', dist)))
  assert.ok(fromHtml.length && fromCss.length)
  for (const url of [...fromHtml, ...fromCss]) {
    assert.ok(url.href.startsWith(dist.href) && existsSync(url), url.href)
  }
})
