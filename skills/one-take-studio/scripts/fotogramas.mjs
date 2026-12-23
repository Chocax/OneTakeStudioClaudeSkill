// Uso: node fotogramas.mjs <proyecto> <salida> 1.2 3 7.5 ...   (requiere puppeteer-core y Chrome; CHROME_PATH si no lo encuentra)
import puppeteer from 'puppeteer-core'
import { existsSync, mkdirSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'
const [dir, out, ...times] = process.argv.slice(2)
const executablePath = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && existsSync(p))
const b = await puppeteer.launch({ executablePath, args: ['--no-sandbox', '--allow-file-access-from-files'] })
const g = await b.newPage()
await g.setViewport({ width: +(process.env.ANCHO || 1920), height: +(process.env.ALTO || 1080) })
g.on('pageerror', (e) => console.error(e.message))
await g.goto(pathToFileURL(resolve(dir, 'index.html')).href)
await g.evaluate(async () => { await Promise.all([...document.fonts].map((f) => f.load())); return true })
mkdirSync(out, { recursive: true })
for (const t of times) {
  await g.evaluate((t) => { window.__timelines.main.seek(t, false) }, +t)
  await g.screenshot({ path: join(out, `${t}.jpg`), type: 'jpeg', quality: 88 })
}
await b.close()
