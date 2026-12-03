// Baixa as imagens listadas em scripts/imagens.json, junta com o que estiver em /_originais
// (ou numa pasta passada por argumento) e gera WebP otimizado em /public/images.
//
// Uso:  npm run imagem
//       npm run imagem -- "C:\caminho\da\pasta"   (copia as fotos dessa pasta para _originais)
//
// Nomes esperados (o nome do arquivo é o destino): hero, sobre, contato,
// atendimento-autismo, atendimento-saude, atendimento-palestras
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))
const root = path.resolve(here, '..')
const originals = path.join(root, '_originais')
const out = path.join(root, 'public', 'images')
fs.mkdirSync(originals, { recursive: true })
fs.mkdirSync(out, { recursive: true })

const SLOTS = {
  hero: 1800,
  sobre: 1400,
  contato: 1800,
  'atendimento-autismo': 1100,
  'atendimento-saude': 1100,
  'atendimento-palestras': 1100,
}
const isImg = (f) => /\.(jpe?g|png|webp|avif)$/i.test(f)
const slug = (f) => path.parse(f).name.toLowerCase().replace(/[^a-z0-9-]+/g, '-')

// 1) pasta extra
const extra = process.argv[2]
if (extra) {
  for (const f of fs.readdirSync(extra).filter(isImg)) {
    fs.copyFileSync(path.join(extra, f), path.join(originals, f))
    console.log('↳ copiado', f)
  }
}

// 2) downloads
const list = JSON.parse(fs.readFileSync(path.join(here, 'imagens.json'), 'utf8'))
for (const { nome, url } of list) {
  const have = fs.readdirSync(originals).some((f) => isImg(f) && slug(f) === nome)
  if (have) continue
  try {
    const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' } })
    if (!res.ok) throw new Error('HTTP ' + res.status)
    const ext = (res.headers.get('content-type') || '').includes('png') ? 'png' : 'jpg'
    fs.writeFileSync(path.join(originals, `${nome}.${ext}`), Buffer.from(await res.arrayBuffer()))
    console.log('↓ baixado', nome)
  } catch (e) {
    console.error('✗ não consegui baixar', nome, '-', e.message)
  }
}

// 3) converte
const files = fs.readdirSync(originals).filter(isImg)
let done = 0
for (const f of files) {
  const name = slug(f)
  const width = SLOTS[name] || 1600
  await sharp(path.join(originals, f)).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(out, name + '.webp'))
  const m = await sharp(path.join(out, name + '.webp')).metadata()
  console.log('✓', name + '.webp', m.width + 'x' + m.height)
  done++
}

const faltam = Object.keys(SLOTS).filter((s) => !fs.existsSync(path.join(out, s + '.webp')))
console.log(`\n${done} imagens em public/images.`)
if (faltam.length) console.log('Ainda sem foto (usa o fundo 3D):', faltam.join(', '))
