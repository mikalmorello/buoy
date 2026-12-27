// Builds the static site into dist/. Links are relative, so it works at any address.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import pug from 'pug'
import * as sass from 'sass'

const root = new URL('.', import.meta.url).pathname
const out = `${root}dist`

rmSync(out, { recursive: true, force: true })
mkdirSync(`${out}/css`, { recursive: true })
cpSync(`${root}public`, out, { recursive: true })
writeFileSync(`${out}/index.html`, pug.renderFile(`${root}src/index.pug`))
writeFileSync(`${out}/css/buoy.css`, sass.compile(`${root}src/buoy.scss`, { style: 'compressed' }).css)
writeFileSync(`${out}/.nojekyll`, '')
console.log('Built dist/')
