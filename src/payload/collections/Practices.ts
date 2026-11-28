import type { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { makeBidirectionalHook } from '../hooks/bidirectionalSync'

export const practicesCollection: CollectionConfig = {
  slug: 'practices',
  admin: { useAsTitle: 'title' },
  hooks: {
    afterChange: [
      // Keep attorneys.practice_areas in sync when practice changes related_attorneys
      makeBidirectionalHook({
        sourceField: 'related_attorneys',
        targetCollection: 'attorneys',
        targetField: 'practice_areas',
      }),
    ],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      admin: {
        position: 'sidebar',
        description: 'URL slug, e.g. "mergers-acquisitions"',
      },
    },
    {
      name: 'practice_area_description',
      type: 'richText',
      label: 'Practice Area Description',
      editor: lexicalEditor(),
    },
    {
      name: 'related_attorneys',
      type: 'relationship',
      relationTo: 'attorneys',
      hasMany: true,
      label: 'Related Attorneys',
      admin: {
        description: 'Auto-synced when attorneys select this practice area.',
      },
    },
    {
      name: 'related_practice_areas',
      type: 'relationship',
      relationTo: 'practices',
      hasMany: true,
      label: 'Related Practice Areas',
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'metaTitle', type: 'text' },
        { name: 'metaDescription', type: 'textarea' },
        { name: 'ogImage', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar' },
    },
  ],
}
