import { createServer } from 'node:http'
import { open } from 'node:fs/promises'
import { join } from 'node:path'
import { pipeline } from 'node:stream/promises'

// The player is self-contained. Only serve a complete, explicitly named build.
const host = process.env.HOST || '127.0.0.1'
const root = process.env.BUILDS || 'dist'
const server = createServer(async (req, res) => {
  const path = req.url.split('?')[0]
  const version = /^\/(v\d+\.\d+\.\d+)\/?$/.exec(path)?.[1]
  if (!['GET', 'HEAD'].includes(req.method) || (!version && path !== '/' && path !== '/Copenhagen-1840.html')) {
    res.writeHead(404).end()
    return
  }
  const file = join(version || root, 'Copenhagen-1840.html')
  const gzip = /\bgzip\b/.test(req.headers['accept-encoding'] || '')
  let source
  try {
    if (gzip) source = await open(file + '.gz').catch(() => undefined)
    const compressed = Boolean(source)
    source ??= await open(file)
    const { size, mtimeMs } = await source.stat()
    const tag = '"' + size + '-' + Math.floor(mtimeMs) + '"'
    res.setHeader('Cache-Control', 'private, no-cache')
    res.setHeader('Vary', 'Accept-Encoding')
    res.setHeader('ETag', tag)
    if (req.headers['if-none-match'] === tag) {
      res.writeHead(304).end()
      return
    }
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.setHeader('Content-Length', size)
    if (compressed) res.setHeader('Content-Encoding', 'gzip')
    if (req.method === 'HEAD') res.end()
    else await pipeline(source.createReadStream(), res)
  } catch (error) {
    if (!res.headersSent && !res.destroyed) res.writeHead(error.code === 'ENOENT' ? 404 : 500).end()
  } finally {
    await source?.close()
  }
})
server.listen(1840, host, () => console.log('Playing at http://' + host + ':1840/'))
