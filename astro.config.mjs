import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: 'https://lachlanwebb.xyz',
  integrations: [sitemap()],
  redirects: { '/writing/rebuilding-this-site': '/writing/llms-are-overtaking-robotics-models/' },
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } } },
})
