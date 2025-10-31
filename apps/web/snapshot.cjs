/* Node 18+ has global fetch */
const fs = require('node:fs')
const path = require('node:path')

const CMS = process.env.NEXT_PUBLIC_CMS_URL || 'http://127.0.0.1:1337'
const TOKEN = process.env.STRAPI_READ_TOKEN || '' // optional

async function main() {
  const url = `${CMS}/api/press-releases?fields[0]=slug&sort=publishedAt:desc&pagination[pageSize]=1000`
  const headers = TOKEN ? { Authorization: `Bearer ${TOKEN}` } : undefined

  const res = await fetch(url, { headers })
  if (!res.ok) {
    throw new Error(`Snapshot fetch failed: ${res.status} ${res.statusText}`)
  }
  const json = await res.json()
  const slugs = (json.data || [])
    .map(d => d?.attributes?.slug)
    .filter(s => typeof s === 'string' && s.length > 0)

  const outDir = path.join(__dirname, '..', 'app', '(routes)', 'press', '_snapshot')
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'press-slugs.json'), JSON.stringify(slugs, null, 2))
  console.log(`Wrote ${slugs.length} press slugs to _snapshot/press-slugs.json`)
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
