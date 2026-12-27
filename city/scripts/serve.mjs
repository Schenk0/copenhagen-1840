import { createServer } from 'node:http'
import { open, readdir } from 'node:fs/promises'
import { extname, join } from 'node:path'
import { pipeline } from 'node:stream/promises'

const host = process.env.HOST || '127.0.0.1'
const root = process.env.BUILDS || 'dist'
const port = Number(process.env.PORT || 1840)
const html = 'Copenhagen-1840.html'
const types = {
  '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.glb':'model/gltf-binary', '.bin':'application/octet-stream',
  '.mp3':'audio/mpeg', '.jpg':'image/jpeg', '.webp':'image/webp', '.png':'image/png',
}
const release = /^v\d+\.\d+\.\d+$/
async function find(file, gzip) {
  try {
    return { source:await open(file), gzip }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
}

async function serve(directory, name, gzip) {
  const file = name === html ? join(directory, html) : join(directory, 'web', name)
  if (gzip && /\.(glb|js|bin|html)$/.test(name)) {
    const compressed = await find(file + '.gz', true)
    if (compressed) return compressed
  }
  return find(file, false)
}

// Only the named player and content-addressed assets are reachable. Old
// single-file releases remain playable at their original versioned URLs.
const server = createServer(async (req, res) => {
  const path = req.url.split('?')[0]
  const match = /^\/(?:(v\d+\.\d+\.\d+)(?:\/|$))?(Copenhagen-1840\.html|index\.html|assets\/[0-9a-f]{24}\.(?:js|glb|bin|mp3|jpg|webp|png))?$/.exec(path)
  if (!match || !['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(404).end()
    return
  }
  const [, version, name = 'index.html'] = match
  const asset = name.startsWith('assets/')
  const gzip = /\bgzip\b/.test(req.headers['accept-encoding'] || '')
  let source
  try {
    const directory = version || root
    let response = await serve(directory, name, gzip)
    if (!response && name === 'index.html') response = await serve(directory, html, gzip)
    // An open tab may still be fetching details when the live build changes.
    if (!response && asset && !version && process.env.BUILDS) {
      for (const dir of await readdir('.')) {
        if (!release.test(dir)) continue
        response = await serve(dir, name, gzip)
        if (response) break
      }
    }
    if (!response) {
      res.writeHead(404).end()
      return
    }
    source = response.source
    const { size, mtimeMs } = await source.stat()
    const tag = '"' + size + '-' + Math.floor(mtimeMs) + '"'
    res.setHeader('Cache-Control', asset ? 'private, max-age=31536000, immutable' : 'private, no-cache')
    res.setHeader('Vary', 'Accept-Encoding')
    res.setHeader('ETag', tag)
    if (req.headers['if-none-match'] === tag) {
      res.writeHead(304).end()
      return
    }
    res.setHeader('Content-Type', types[extname(name)])
    res.setHeader('Content-Length', size)
    if (response.gzip) res.setHeader('Content-Encoding', 'gzip')
    if (req.method === 'HEAD') res.end()
    else await pipeline(source.createReadStream(), res)
  } catch {
    if (!res.headersSent && !res.destroyed) res.writeHead(500).end()
  } finally {
    await source?.close()
  }
})
server.listen(port, host, () => console.log('Playing at http://' + host + ':' + port + '/'))
