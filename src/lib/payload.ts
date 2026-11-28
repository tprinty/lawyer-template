import config from '../../payload.config'
import { getPayload } from 'payload'

let _payload: Awaited<ReturnType<typeof getPayload>> | null = null

/** Returns a singleton Payload instance using the local API (no HTTP). */
export async function getPayloadClient() {
  if (!_payload) {
    _payload = await getPayload({ config })
  }
  return _payload
}

export async function getAttorneys(opts?: {
  practiceArea?: string
  office?: string
  admission?: string
  limit?: number
  featured?: boolean
}) {
  const payload = await getPayloadClient()
  const where: Record<string, any> = {}

  if (opts?.practiceArea) {
    where['practice_areas.slug'] = { equals: opts.practiceArea }
  }
  if (opts?.office) {
    where['office.name'] = { equals: opts.office }
  }
  if (opts?.admission) {
    where['admissions.state'] = { equals: opts.admission }
  }
  if (opts?.featured) {
    where['featured'] = { equals: true }
  }

  return payload.find({
    collection: 'attorneys',
    where,
    limit: opts?.limit ?? 100,
    depth: 2,
    sort: 'order',
  })
}

export async function getAttorneyBySlug(slug: string) {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'attorneys',
    where: { slug: { equals: slug } },
    depth: 3,
    limit: 1,
  })
  return result.docs[0] ?? null
}

export async function getPractices() {
  const payload = await getPayloadClient()
  return payload.find({
    collection: 'practices',
    limit: 100,
    depth: 1,
    sort: 'order',
  })
}

export async function getPracticeBySlug(slug: string) {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'practices',
    where: { slug: { equals: slug } },
    depth: 3,
    limit: 1,
  })
  return result.docs[0] ?? null
}

export async function getPosts(opts?: {
  limit?: number
  practiceArea?: string
  status?: string
}) {
  const payload = await getPayloadClient()
  const where: Record<string, any> = {
    status: { equals: opts?.status ?? 'published' },
  }
  if (opts?.practiceArea) {
    where['practice_areas.slug'] = { equals: opts.practiceArea }
  }
  return payload.find({
    collection: 'posts',
    where,
    limit: opts?.limit ?? 20,
    depth: 2,
    sort: '-publishedAt',
  })
}

export async function getPostBySlug(slug: string) {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
    depth: 3,
    limit: 1,
  })
  return result.docs[0] ?? null
}

export async function getPageBySlug(slug: string) {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    depth: 2,
    limit: 1,
  })
  return result.docs[0] ?? null
}

export async function getAllPages() {
  const payload = await getPayloadClient()
  return payload.find({ collection: 'pages', limit: 100, depth: 0 })
}

export async function getSiteSettings() {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'site-settings', depth: 2 })
}

export async function getOffices() {
  const payload = await getPayloadClient()
  return payload.find({ collection: 'offices', limit: 50, sort: 'order' })
}
