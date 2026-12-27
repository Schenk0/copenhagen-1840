import { createHash } from 'node:crypto'
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { basename, extname, join } from 'node:path'
import { gzipSync } from 'node:zlib'
import { build } from 'esbuild'
import sharp from 'sharp'
import { meshPack, packResidents } from './art/pack_residents.mjs'
import { packPortable, packStreet } from './art/pack_street.mjs'

// A release still has a self-contained HTML edition. Browsers visiting the
// server can cache art independently of the code and load it as it is needed.
export async function buildWeb(options, template, views, licenses) {
  const directory = 'dist/web-next'
  await rm(directory, { recursive: true, force: true })
  await mkdir(join(directory, 'assets'), { recursive: true })
  const pending = new Map()
  function emit(bytes, ext) {
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 24)
    const url = 'assets/' + hash + ext
    if (!pending.has(url)) {
      const file = join(directory, url)
      const compress = ['.js', '.bin', '.glb'].includes(ext)
      const writes = [writeFile(file, bytes)]
      if (compress) writes.push(writeFile(file + '.gz', gzipSync(bytes, { level: 5 })))
      pending.set(url, Promise.all(writes))
    }
    return url
  }
  const { starter, street, full } = await packResidents(await readFile('assets/cast/residents.glb'))
  const streetBodies = emit(street, '.glb')
  const additions = {}
  function split(base, fine) {
    const url = emit(base, '.glb')
    additions[url] = fine.map(chunk => emit(chunk, '.glb'))
    return url
  }
  const urlModule = url => ({ contents: 'export default ' + JSON.stringify(url), loader: 'js' })
  const previews = {}
  const details = []
  let sky
  const webAssets = {
    name: 'city-assets',
    setup(ctx) {
      ctx.onLoad({ filter: /\.(glb|mp3)$|[/\\]interiors[/\\].+\.bin$/ }, async ({path}) => {
        const name = basename(path)
        if (name === 'residents.glb') return urlModule(split(starter, full))
        const bytes = await readFile(path)
        if (name === 'flock.glb' || name === 'saddle.glb') {
          const { source, pack } = await meshPack(bytes)
          const immediate = [], close = []
          for (const node of source.nodes) {
            if (/^(?:cow|ewe|lamb|sidesaddle)$/.test(node.name)) close.push(pack([node]))
            else immediate.push(node)
          }
          return urlModule(split(pack(immediate), close))
        }
        if (name === 'portable.glb') return urlModule(emit(await packPortable(bytes, emit), '.glb'))
        if (['boats.glb', 'bourse.glb', 'royal.glb', 'petzold.glb'].includes(name)) {
          const kit = await packStreet(bytes)
          details.push(...kit.close.map(chunk => emit(chunk, '.glb')))
          return urlModule(emit(kit.starter, '.glb'))
        }
        return urlModule(emit(bytes, extname(path)))
      })
      ctx.onLoad({ filter: /\.(jpg|webp|png)$/ }, async ({path}) => {
        const bytes = await readFile(path)
        const url = emit(bytes, extname(path))
        if (basename(path) === 'june.webp') sky = url
        if (bytes.length > 42000 && !/^(?:walks|june|beds|soil|auction|brewery|shoes|parasol|sypose|sadel)\.webp$/.test(basename(path))) {
          const paving = /^(?:setts|rounded)(?:-n)?\.webp$/.test(basename(path))
          const size = paving ? 1024 : 384
          const preview = await sharp(bytes).resize(size, size, {fit:'inside', withoutEnlargement:true})
            .webp({quality:paving ? 88 : 82, effort:3}).toBuffer()
          if (preview.length < bytes.length * .75) previews[url] = emit(preview, '.webp')
        }
        return urlModule(url)
      })
    },
  }
  const result = await build({ ...options, plugins: [webAssets], define: { ...options.define, __STREET_BODIES__: JSON.stringify(streetBodies) } })
  const js = 'const __PREVIEWS__=' + JSON.stringify(previews, Object.keys(previews).sort()) +
    ',__ADDITIONS__=' + JSON.stringify(additions, Object.keys(additions).sort()) +
    ',__STREET_DETAILS__=' + JSON.stringify(details.sort()) + ';\n' + result.outputFiles[0].text
  const bundle = emit(Buffer.from(js), '.js')
  // Three needs the sky before it can light the first scene. Start it
  // with the script so it doesn't wait behind the paving and wall maps.
  let page = template.replace('</head>', '<link rel="preload" as="image" crossorigin href="' + sky + '" />\n  </head>')
  page = page.replace(/<script>\s*\/\* BUNDLE \*\/\s*<\/script>/,
    '<script src="' + bundle + '" defer onerror="document.getElementById(\'arrival-progress\').hidden=true;document.getElementById(\'arrival-stage\').textContent=\'Connection lost.\';document.getElementById(\'retry\').hidden=false"></script>')
  for (const [name, jpg] of views) page = page.replaceAll(name + '.jpg', emit(jpg, '.jpg'))
  await Promise.all(pending.values())
  await writeFile(join(directory, 'index.html'), page + licenses)
  await rm('dist/web', { recursive:true, force:true })
  await rename(directory, 'dist/web')
  console.log('Prepared the website with ' + pending.size + ' cacheable files.')
}
