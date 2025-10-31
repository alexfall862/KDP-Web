import Link from 'next/link'
import { getPress } from '../../../lib/api'

export default async function PressIndex() {
  const posts = await getPress()
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Press Releases</h1>
      <ul className="space-y-3">
        {posts.map((p: any) => (
          <li key={p.id} className="border p-3 rounded">
            <Link href={`/press/${p.slug}/`} className="font-semibold">
              {p.title}
            </Link>
            <div className="text-sm text-gray-600">
              {p.publishedAt ? new Date(p.publishedAt).toLocaleDateString() : 'Unpublished'}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
