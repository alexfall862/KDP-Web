import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const CMS =
  (globalThis as any)?.process?.env?.NEXT_PUBLIC_CMS_URL ??
  'http://127.0.0.1:1337'

async function j(url: string) {
  const r = await fetch(url, { cache: 'no-store' })
  if (!r.ok) throw new Error(`Request failed: ${r.status}`)
  return r.json()
}

export async function getJSON(pathOrUrl: string, init?: RequestInit) {
  const url = /^https?:\/\//i.test(pathOrUrl)
    ? pathOrUrl
    : `/cms-api/${pathOrUrl.replace(/^\/+/, '')}`

  let res: Response
  try {
    res = await fetch(url, { cache: 'no-store', next: { revalidate: 0 }, ...init })
  } catch (err: any) {
    throw new Error(`Fetch failed: ${url} → ${err?.message ?? err}`)
  }

  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new Error(`Request failed ${res.status} ${url}\n${body.slice(0, 500)}`)
  }
  const ct = res.headers.get('content-type') || ''
  return ct.includes('application/json') ? res.json() : res.text()
}

export async function getOrgs() {
  const data = await j(`${CMS}/api/organizations?sort=name:asc&pagination[pageSize]=100`)
  return data.data.map((d:any) => ({ id: d.id, ...d.attributes }))
}
export async function getPeople() {
  const data = await j(`${CMS}/api/people?sort=name:asc&pagination[pageSize]=100`)
  return data.data.map((d:any) => ({ id: d.id, ...d.attributes }))
}
export async function getPress() {
  const data = await j(`${CMS}/api/press-releases?sort=publishedAt:desc&pagination[pageSize]=50`)
  return data.data.map((d: any) => ({ id: d.id, slug: d.attributes.slug, ...d.attributes }))
}

export async function getPressBySlug(slug: string) {
  try {
    const data = await j(
      `${CMS}/api/press-releases?filters[slug][$eq]=${slug}&pagination[pageSize]=1`
    )
    const d = data.data?.[0]
    if (!d) return null
    return { id: d.id, ...d.attributes }
  } catch {
    return null
  }
}
export async function getPressSlugs(): Promise<string[]> {
  // 1) Try snapshot file (created by scripts/snapshot.cjs)
  try {
    const p = join(process.cwd(), 'app', '(routes)', 'press', '_snapshot', 'press-slugs.json')
    const raw = readFileSync(p, 'utf8')
    const slugs = JSON.parse(raw)
    if (Array.isArray(slugs) && slugs.every(s => typeof s === 'string')) return slugs
  } catch {
    // no snapshot or invalid — fall back to live fetch
  }

  // 2) Fallback: live fetch (useful for dev)
  try {
    const data = await j(
      `${CMS}/api/press-releases?fields[0]=slug&sort=publishedAt:desc&pagination[pageSize]=500`
    )
    return (data.data || [])
      .map((d: any) => d?.attributes?.slug)
      .filter((s: unknown): s is string => typeof s === 'string' && s.length > 0)
  } catch {
    return []
  }
}