import type { APIRoute } from 'astro'
import { clientConfig } from '../../client.config'

export const prerender = false

export const GET: APIRoute = () => {
  const siteUrl = import.meta.env.PUBLIC_SITE_URL ?? clientConfig.siteUrl ?? ''
  return new Response(
    [
      'User-agent: *',
      'Allow: /',
      'Disallow: /admin/',
      `Sitemap: ${siteUrl}/sitemap.xml`,
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain' } }
  )
}
