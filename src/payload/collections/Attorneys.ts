import type { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { makeBidirectionalHook } from '../hooks/bidirectionalSync'

export const attorneysCollection: CollectionConfig = {
  slug: 'attorneys',
  admin: { useAsTitle: 'name' },
  hooks: {
    afterChange: [
      // Keep practices.related_attorneys in sync when attorney changes practice_areas
      makeBidirectionalHook({
        sourceField: 'practice_areas',
        targetCollection: 'practices',
        targetField: 'related_attorneys',
      }),
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        // ── Tab 1: General ──────────────────────────────────────────────────
        {
          label: 'General',
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'job_title', type: 'text', label: 'Job Title' },
            {
              name: 'office',
              type: 'relationship',
              relationTo: 'offices',
              hasMany: false,
            },
            {
              name: 'biography',
              type: 'richText',
              editor: lexicalEditor(),
            },
            {
              name: 'bio_image',
              type: 'upload',
              relationTo: 'media',
              label: 'Bio Hero Image (1920×862)',
            },
            {
              name: 'directory_image',
              type: 'upload',
              relationTo: 'media',
              label: 'Directory Portrait (400×500)',
            },
            {
              name: 'education',
              type: 'richText',
              editor: lexicalEditor(),
            },
            {
              name: 'judicial_clerkships',
              type: 'richText',
              label: 'Judicial Clerkships',
              editor: lexicalEditor(),
            },
            {
              name: 'publications_text',
              type: 'richText',
              label: 'Publications (text)',
              editor: lexicalEditor(),
            },
          ],
        },
        // ── Tab 2: Contact ──────────────────────────────────────────────────
        {
          label: 'Contact',
          fields: [
            { name: 'email', type: 'email' },
            { name: 'main_phone', type: 'text', label: 'Main Phone' },
            { name: 'direct_phone', type: 'text', label: 'Direct Phone' },
            { name: 'cell_phone', type: 'text', label: 'Cell Phone' },
            { name: 'address', type: 'textarea' },
            { name: 'linkedin', type: 'text', label: 'LinkedIn URL' },
            {
              name: 'vcard',
              type: 'upload',
              relationTo: 'media',
              label: 'vCard File',
            },
            {
              name: 'bio_pdf',
              type: 'upload',
              relationTo: 'media',
              label: 'Bio PDF',
            },
          ],
        },
        // ── Tab 3: Other Info ───────────────────────────────────────────────
        {
          label: 'Other Info',
          fields: [
            {
              name: 'practice_areas',
              type: 'relationship',
              relationTo: 'practices',
              hasMany: true,
              label: 'Practice Areas',
            },
            {
              name: 'admissions',
              type: 'relationship',
              relationTo: 'admissions',
              hasMany: true,
            },
            {
              name: 'admissions_display',
              type: 'richText',
              label: 'Admissions Display Override',
              editor: lexicalEditor(),
              admin: {
                description: 'Optional wysiwyg override for unusual admission listings (e.g. international bars)',
              },
            },
            {
              name: 'experience',
              type: 'richText',
              editor: lexicalEditor(),
            },
            {
              name: 'affiliations',
              type: 'richText',
              editor: lexicalEditor(),
            },
            {
              name: 'accolades',
              type: 'richText',
              editor: lexicalEditor(),
            },
            {
              name: 'off_the_clock',
              type: 'richText',
              label: 'Off the Clock',
              editor: lexicalEditor(),
            },
          ],
        },
        // ── Tab 4: SEO ──────────────────────────────────────────────────────
        {
          label: 'SEO',
          fields: [
            { name: 'metaTitle', type: 'text' },
            { name: 'metaDescription', type: 'textarea' },
            {
              name: 'ogImage',
              type: 'upload',
              relationTo: 'media',
              label: 'OG Image',
            },
          ],
        },
      ],
    },
    // ── Sidebar fields (always visible) ──────────────────────────────────────
    {
      name: 'slug',
      type: 'text',
      required: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar' },
    },
  ],
}
