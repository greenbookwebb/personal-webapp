import { getCollection, type CollectionEntry } from 'astro:content'

export type Post = CollectionEntry<'writing'>

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('writing', ({ data }) => import.meta.env.DEV || !data.draft)
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
}

export const postUrl = (post: Post) => post.data.external ?? `/writing/${post.id}/`

export const postHost = (url: string) => `↗ ${new URL(url).hostname.replace(/^www\./, '')}`

export const monthYear = (d: Date) =>
  d.toLocaleDateString('en-AU', { month: 'long', year: 'numeric', timeZone: 'UTC' })

export const fullDate = (d: Date) =>
  d.toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export const dayMonth = (d: Date) =>
  d.toLocaleDateString('en-AU', { day: '2-digit', month: '2-digit', timeZone: 'UTC' })

export function readingTime(body = '') {
  const words = body.trim().split(/\s+/).length
  return Math.max(1, Math.round(words / 230))
}
