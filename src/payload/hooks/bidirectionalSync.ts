import type { CollectionAfterChangeHook } from 'payload'

// Prevents infinite loops when hooks trigger each other
const syncing = new Set<string>()

interface BidirectionalSyncOptions {
  sourceField: string
  targetCollection: string
  targetField: string
}

/**
 * Creates an afterChange hook that keeps two relationship fields in sync.
 *
 * Example: when an attorney saves practice_areas, this ensures each
 * practice's related_attorneys list is updated to match.
 */
export function makeBidirectionalHook(opts: BidirectionalSyncOptions): CollectionAfterChangeHook {
  return async ({ doc, req }) => {
    const { payload } = req
    const sourceId = String(doc.id)
    const lockKey = `${opts.targetCollection}:${sourceId}:${opts.targetField}`

    // Skip if we're already syncing this relationship (prevents loops)
    if (syncing.has(lockKey)) return doc
    syncing.add(lockKey)

    try {
      const sourceIds: string[] = (doc[opts.sourceField] ?? []).map((v: any) =>
        typeof v === 'object' ? String(v.id) : String(v)
      )

      // Remove this source from targets that are no longer linked
      const currentlyLinked = await payload.find({
        collection: opts.targetCollection as any,
        where: { [opts.targetField]: { in: [sourceId] } },
        limit: 200,
        depth: 0,
      })

      for (const target of currentlyLinked.docs) {
        if (sourceIds.includes(String(target.id))) continue

        const currentLinks: string[] = ((target as any)[opts.targetField] ?? []).map((v: any) =>
          typeof v === 'object' ? String(v.id) : String(v)
        )
        await payload.update({
          collection: opts.targetCollection as any,
          id: target.id,
          data: {
            [opts.targetField]: currentLinks.filter((id) => id !== sourceId),
          },
        })
      }

      // Add this source to targets that should list it but don't yet
      for (const targetId of sourceIds) {
        const target = await payload.findByID({
          collection: opts.targetCollection as any,
          id: targetId,
          depth: 0,
        })
        const currentLinks: string[] = ((target as any)[opts.targetField] ?? []).map((v: any) =>
          typeof v === 'object' ? String(v.id) : String(v)
        )
        if (!currentLinks.includes(sourceId)) {
          await payload.update({
            collection: opts.targetCollection as any,
            id: targetId,
            data: {
              [opts.targetField]: [...currentLinks, sourceId],
            },
          })
        }
      }
    } finally {
      syncing.delete(lockKey)
    }

    return doc
  }
}
