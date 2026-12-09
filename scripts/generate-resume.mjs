import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import path from 'node:path'
const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright')
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--disable-gpu', '--in-process-gpu', '--disable-software-rasterizer'] })
try {
  const page = await browser.newPage()
  await page.goto(pathToFileURL(path.resolve('public/docs/rafael-pontes-curriculo.html')).href)
  await page.pdf({ path: 'public/docs/rafael-pontes-curriculo.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true })
  console.log('Currículo PDF gerado.')
} finally { await browser.close() }
