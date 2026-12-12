import { SITE } from '../data/site'
import { getPosts, postUrl } from '../lib/posts'

export async function GET() {
  const url = (path: string) => new URL(path, SITE.url).href
  const posts = (await getPosts()).filter((post) => !post.data.draft)
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    '## About and work',
    '',
    `- [Home](${url('/')}): Bio, current work and experience.`,
    `- [Projects](${url('/projects/')}): Selected work projects.`,
    `- [Reading](${url('/reading/')}): Books and articles.`,
    '',
    '## Writing',
    '',
    `- [Writing index](${url('/writing/')}): Published posts by year.`,
    ...posts.map((post) => `- [${post.data.title}](${url(postUrl(post))}): ${post.data.description}`),
    '',
    '## Feeds and discovery',
    '',
    `- [RSS feed](${url('/rss.xml')})`,
    `- [XML sitemap](${url('/sitemap-index.xml')})`,
    '',
  ]
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
