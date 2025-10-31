import http from 'node:http'
import { stat } from 'node:fs/promises'
import { createReadStream } from 'node:fs'
import { extname, join } from 'node:path'

const out = 'out'               // Next export output
const port = process.env.PORT || 3000

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif'
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`)
  let path = join(out, decodeURIComponent(url.pathname))
  try {
    const stats = await stat(path).catch(async () => stat(path + '/index.html'))
    if (stats.isDirectory()) path = join(path, 'index.html')
    const ext = extname(path)
    res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream')

    const isAsset = /\.[a-f0-9]{8,}\./.test(path) || ['.js', '.css', '.png', '.jpg', '.jpeg', '.webp', '.avif', '.svg'].includes(ext)
    if (isAsset) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
    } else {
      res.setHeader('Cache-Control', 'no-cache')
    }
    createReadStream(path).pipe(res)
  } catch (e) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Not found')
  }
}).listen(port, () => console.log(`Static server on :${port}`))
