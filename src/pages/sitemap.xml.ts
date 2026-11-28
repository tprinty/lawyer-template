import type { APIRoute } from 'astro'
import { getAttorneys, getPractices, getPosts, getAllPages } from '../lib/payload'
import { clientConfig } from '../../client.config'

export const prerender = false

export const GET: APIRoute = async () => {
  const siteUrl = import.meta.env.PUBLIC_SITE_URL ?? clientConfig.siteUrl ?? ''

  const [
    { docs: attorneys },
    { docs: practices },
    { docs: posts },
    { docs: pages },
  ] = await Promise.all([
    getAttorneys(),
    getPractices(),
    getPosts({ limit: 1000 }),
    getAllPages(),
  ])

  const urls: { loc: string; priority: string; changefreq?: string }[] = [
    { loc: siteUrl, priority: '1.0', changefreq: 'weekly' },
    { loc: `${siteUrl}/attorneys`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${siteUrl}/practices`, priority: '0.9', changefreq: 'monthly' },
    ...(clientConfig.features.newsAndInsights
      ? [{ loc: `${siteUrl}/news`, priority: '0.8', changefreq: 'weekly' }]
      : []),
    ...attorneys.map((a: any) => ({
      loc: `${siteUrl}/attorneys/${a.slug}`,
      priority: '0.8',
      changefreq: 'monthly',
    })),
    ...practices.map((p: any) => ({
      loc: `${siteUrl}/practices/${p.slug}`,
      priority: '0.8',
      changefreq: 'monthly',
    })),
    ...posts.map((p: any) => ({
      loc: `${siteUrl}/news/${p.slug}`,
      priority: '0.6',
      changefreq: 'never',
    })),
    ...pages.map((p: any) => ({
      loc: `${siteUrl}/${p.slug}`,
      priority: '0.7',
      changefreq: 'monthly',
    })),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <priority>${u.priority}</priority>
    ${u.changefreq ? `<changefreq>${u.changefreq}</changefreq>` : ''}
  </url>`
  )
  .join('\n')}
</urlset>`

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
