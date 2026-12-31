import { build } from 'esbuild'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { buildWeb } from './web.mjs'

const file = path => readFile(path, 'utf8')
// Inline the small road painter in both editions so it also runs from file://.
const painter = await build({entryPoints:['src/roadWorker.ts'],bundle:true,minify:true,write:false,target:'es2022'})
const options = {
  define: { __ROAD_WORKER__: JSON.stringify(painter.outputFiles[0].text) },
  entryPoints: ['src/main.ts'],
  loader: { '.ttf': 'binary', '.bin': 'binary', '.glb': 'binary', '.hdr': 'binary', '.wav': 'binary', '.mp3': 'binary', '.jpg': 'dataurl', '.png': 'dataurl', '.webp': 'dataurl' },
  bundle: true,
  minify: true,
  legalComments: 'inline',
  format: 'iife',
  target: 'es2022',
  write: false,
}
const licenses = await Promise.all(['three', 'earcut'].map(lib => file('node_modules/' + lib + '/LICENSE')))
licenses.push(await file('assets/workshop/MESHOPT-LICENSE.md'),await file('assets/papers/OFL.txt'),await file('assets/papers/OFL-HerrVonMuellerhoff.txt'))
const credits = '\n<!--\n' + licenses.join('\n') + '\n-->'
const template = await file('index.html')
const views = new Map()
for (const name of ['1840-Faber', '1844-Henriques', '1839-Petersen', '1840-Neubourg', '1840-Holm', '1836-Koebke', '1800-Juel', '1852-Kyhn']) {
  views.set(name, await readFile('../research/views/' + name + '.jpg'))
}
views.set('amagerport-start', await readFile('assets/amagerport-start.jpg'))
await mkdir('dist', { recursive: true })
if (!process.argv.includes('--web')) {
  const result = await build(options)
  const script = result.outputFiles[0].text.replaceAll(/<\/script/gi, '<\\/script')
  let page = template.replace('/* BUNDLE */', () => script)
  for (const [name,jpg] of views) page = page.replaceAll(name + '.jpg', 'data:image/jpeg;base64,' + jpg.toString('base64'))
  await writeFile('dist/Copenhagen-1840.html', page + credits)
}
if (!process.argv.includes('--offline')) await buildWeb(options, template, views, credits)
