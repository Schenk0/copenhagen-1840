import { createHash } from 'node:crypto'
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { basename, dirname, extname, join } from 'node:path'
import { gzipSync } from 'node:zlib'
import { build } from 'esbuild'
import sharp from 'sharp'
import { meshPack, packResidents, readGLB } from './art/pack_residents.mjs'
import { packPortable, packStreet, packStatue } from './art/pack_street.mjs'

// Stage less prominent static batches, including the projecting shop
// signs. Drivers and traders clone their loads directly and need them now.
// Keep the plaice on the scales and the swimming cod detailed on arrival.
const distant = {
  'smakke.glb': ['smakke'],
  'wheels.glb': ['kuglepost'],
  'market.glb': ['cheese', 'herring'],
  'signwork.glb': ['klenzKringle','klenzBread','smedKey','faberKringle'],
  'morning.glb': ['barrelBasket'],
  'classic.glb': ['acanthus', 'ionic', 'urn'],
  'pier.glb': ['nested', 'roundwood', 'utensils', 'washTub'],
  'salon.glb': ['bell', 'biscuits', 'bolts', 'calf', 'ink', 'lampChimney', 'oranges', 'tableLinen', 'volumes'],
  'stores.glb': ['bornholm', 'saucers', 'standur'],
  'shores.glb': ['oilskin', 'sheet', 'towel'],
  'fish.glb': ['eel', 'smoked'],
  // A full/far pair for every model. packStreet keeps the rowboat on hand.
  'boats.glb': null,
  'brig.glb': null,
  'bourse.glb': null,
  'royal.glb': null,
  'port77.glb': null,
  'petzold.glb': null,
  'hoejbro.glb': null,
  'tommerbro.glb': null,
  'brogade.glb': null,
  'amalie68.glb': null,
  'strand70.glb': null,
}

// The gardens, riding schools and harbour only appear farther along the
// walk. Keep their colour and normal pairs at the same initial size.
const grounds = new Set([
  'nyhavn/border0', 'nyhavn/border1', 'nyhavn/fern_02', 'nyhavn/periwinkle_plant',
  'nyhavn/flower_gazania', 'nyhavn/flower_ursinia',
  'rosenborg/hedgerow0', 'rosenborg/hedgerow1', 'rosenborg/shrub_02',
  'rosenborg/grass_medium_01', 'rosenborg/dandelion_01',
  'details/dense_sand', 'details/raked_dirt', 'details/marble_rock_01', 'details/roof_slates_03',
  'defence/thatch', 'holmen/grass', 'havn/gravelly_sand',
])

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
  const planting = []
  let sky
  const webAssets = {
    name: 'city-assets',
    setup(ctx) {
      ctx.onLoad({ filter: /\.(glb|mp3|wav)$|[/\\]interiors[/\\].+\.bin$/ }, async ({path}) => {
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
        if (['lions.glb', 'hesten.glb', 'saly.glb'].includes(name))
          return urlModule(emit(await packStatue(bytes, emit(bytes, '.glb')), '.glb'))
        if (name === 'portable.glb') return urlModule(emit(await packPortable(bytes, emit), '.glb'))
        if (Object.hasOwn(distant, name)) {
          const kit = await packStreet(bytes, distant[name])
          details.push(...kit.close.map(chunk => emit(chunk, '.glb')))
          return urlModule(emit(kit.starter, '.glb'))
        }
        // Ship raw room impulses like the other binary lighting and space data.
        const url = emit(bytes, name.endsWith('.wav') ? '.bin' : extname(path))
        if (/^(grove|pil|poplars|plants|botany|sward|marsh)\.glb$/.test(name)) {
          // Applying node scale in place collapses sub-metre plants if
          // their positions are integers. The game supplies the textures.
          const { source } = readGLB(bytes)
          const channel = name === 'sward.glb' || name === 'marsh.glb' ? 'COLOR_0' : 'TEXCOORD_0'
          for (const mesh of source.meshes) for (const { attributes } of mesh.primitives) {
            if (source.accessors[attributes.POSITION].componentType !== 5126 || !(channel in attributes))
              throw Error(name + ' requires float positions and ' + channel)
          }
          planting.push(url)
        }
        return urlModule(url)
      })
      ctx.onLoad({ filter: /\.(jpg|webp|png)$/ }, async ({path}) => {
        const bytes = await readFile(path)
        const url = emit(bytes, extname(path))
        if (basename(path) === 'june.webp') sky = url
        // The newspaper reader fetches the original only when a page opens.
        const clipping = basename(dirname(path)) === 'sources' || /^(?:auction|brewery|shoes|parasol|sypose|sadel|briller|svane|hoppe|vogn|page[1-6])\.webp$/.test(basename(path))
        if (bytes.length > 42000 && !clipping && !/^(?:walks|june|sward)\.webp$/.test(basename(path))) {
          const paving = /^(?:setts|piksten)(?:-n)?\.webp$/.test(basename(path))
          // Keep the full grid of packed slopes and stone heights. The
          // shader samples these at a specific mip level even at a distance.
          const relief = /^(beds|soil)\.webp$/.test(basename(path))
          const surface = basename(dirname(path)) + '/' + basename(path, extname(path)).replace(/-n$/, '')
          const size = paving ? 1024 : grounds.has(surface) ? 192 : 384
          const preview = relief
            ? await sharp(bytes).webp({quality:95, alphaQuality:95, effort:3}).toBuffer()
            : await sharp(bytes).resize(size, size, {fit:'inside', withoutEnlargement:true})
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
  // These are the first kits that block construction. Start with the
  // script so the scene can take shape while street assets arrive.
  const early = [
    '<link rel="preload" as="image" crossorigin href="' + sky + '" />',
    ...planting.sort().map(url => '<link rel="preload" as="fetch" crossorigin href="' + url + '" />')
  ]
  let page = template.replace('</head>', early.join('\n  ') + '\n  </head>')
  page = page.replace(/<script>\s*\/\* BUNDLE \*\/\s*<\/script>/,
    '<script src="' + bundle + '" defer onerror="document.getElementById(\'arrival-progress\').hidden=true;document.getElementById(\'arrival-stage\').textContent=\'Connection lost.\';document.getElementById(\'retry\').hidden=false"></script>')
  for (const [name, jpg] of views) page = page.replaceAll(name + '.jpg', emit(jpg, '.jpg'))
  await Promise.all(pending.values())
  await writeFile(join(directory, 'index.html'), page + licenses)
  await rm('dist/web', { recursive:true, force:true })
  await rename(directory, 'dist/web')
  console.log('Prepared the website with ' + pending.size + ' cacheable files.')
}
