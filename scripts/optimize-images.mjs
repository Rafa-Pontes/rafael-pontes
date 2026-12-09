import fs from 'node:fs/promises'
import path from 'node:path'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const sharpPath = process.env.SHARP_MODULE || 'sharp'
const sharp = require(sharpPath)
const assets = path.resolve('src/assets')
for (const file of await fs.readdir(assets)) {
  if (!file.endsWith('.png')) continue
  const input = path.join(assets, file)
  const output = input.replace(/\.png$/, '.webp')
  await sharp(input).resize({ width: file === 'rafael-perfil.png' ? 840 : 1280, withoutEnlargement: true }).webp({ quality: 84, effort: 6 }).toFile(output)
  const original = (await fs.stat(input)).size
  const optimized = (await fs.stat(output)).size
  console.log(`${file}: ${(original / 1024).toFixed(0)} KB → ${(optimized / 1024).toFixed(0)} KB (${Math.round((1 - optimized / original) * 100)}% menor)`)
}
