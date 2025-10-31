import { notFound } from 'next/navigation'
import { getPressBySlug, getPressSlugs } from '../../../../lib/api'

export const dynamicParams = false
export const dynamic = 'error' // force static with output: 'export'

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  try {
    const slugs = await getPressSlugs()
    return slugs.map((slug: string) => ({ slug }))
  } catch {
    return []
  }
}

export default async function PressDetail({
  params,
}: {
  params: { slug: string }
}) {
  const post = await getPressBySlug(params.slug)
  if (!post) return notFound()

  return (
    <article className="prose max-w-none">
      <h1>{post.title}</h1>
      <p className="text-sm text-gray-600">
        {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : 'Unpublished'}
        {post.author_text ? ` — ${post.author_text}` : ''}
      </p>
      {post.hero?.url && <img alt="" src={post.hero.url} />}
      <div dangerouslySetInnerHTML={{ __html: post.body }} />
    </article>
  )
}
