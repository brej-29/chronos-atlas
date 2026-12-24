// Packs Earth imagery into two small textures.
// surface.webp: R = shaded relief (Natural Earth), G = land mask, B = night lights (NASA)
// marble.webp:  true-colour Blue Marble (NASA)
import sharp from 'sharp'
import fs from 'node:fs'
import { feature } from 'topojson-client'
import { geoEquirectangular, geoPath } from 'd3-geo'

sharp.cache(false)
const W = 4096, H = 2048, raw = '.cache/raw'
fs.mkdirSync('public/tex', { recursive: true })
const world = JSON.parse(fs.readFileSync('node_modules/world-atlas/land-50m.json'))
const proj = geoEquirectangular().scale(W / (2 * Math.PI)).translate([W / 2, H / 2]).precision(0.05)
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#000"/><path fill="#fff" d="${geoPath(proj)(feature(world, world.objects.land))}"/></svg>`
const grey = (input) => sharp(input, { limitInputPixels: false }).resize(W, H, { fit: 'fill' }).greyscale().removeAlpha().raw().toBuffer()
const [relief, mask, lights] = await Promise.all([
  grey(`${raw}/ne/GRAY_50M_SR_OB.tif`), grey(Buffer.from(svg)), grey(`${raw}/earth-night.jpg`),
])
const rgb = Buffer.alloc(W * H * 3)
for (let i = 0; i < W * H; i++) { rgb[i * 3] = relief[i]; rgb[i * 3 + 1] = mask[i]; rgb[i * 3 + 2] = Math.max(0, lights[i] - 24) }
const packed = sharp(rgb, { raw: { width: W, height: H, channels: 3 } })
// near-lossless keeps the channels from bleeding into each other through chroma subsampling
await packed.clone().webp({ nearLossless: true, quality: 40, effort: 4 }).toFile('public/tex/surface.webp')
await packed.clone().resize(2048).webp({ nearLossless: true, quality: 40 }).toFile('public/tex/surface-sm.webp')
await sharp(`${raw}/marble.jpg`).resize(W, H, { fit: 'fill' }).webp({ quality: 74 }).toFile('public/tex/marble.webp')
await sharp(`${raw}/marble.jpg`).resize(2048, 1024, { fit: 'fill' }).webp({ quality: 74 }).toFile('public/tex/marble-sm.webp')
for (const f of fs.readdirSync('public/tex')) console.log(f, (fs.statSync('public/tex/' + f).size / 1e6).toFixed(2) + 'MB')
