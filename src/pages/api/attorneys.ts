import type { APIRoute } from 'astro'
import { getAttorneys } from '../../lib/payload'

export const prerender = false

export const GET: APIRoute = async ({ url }) => {
  const practiceArea = url.searchParams.get('practice') ?? undefined
  const office = url.searchParams.get('office') ?? undefined
  const admission = url.searchParams.get('admission') ?? undefined
  const featured = url.searchParams.get('featured') === 'true' ? true : undefined

  try {
    const result = await getAttorneys({ practiceArea, office, admission, featured })
    return new Response(JSON.stringify(result.docs), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch {
    return new Response(JSON.stringify({ error: 'Failed to fetch attorneys' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
