import type { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

export const pagesCollection: CollectionConfig = {
  slug: 'pages',
  admin: { useAsTitle: 'title' },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'pageType',
      type: 'select',
      label: 'Page Type',
      options: [
        { label: 'Generic', value: 'generic' },
        { label: 'Careers', value: 'careers' },
        { label: 'Contact', value: 'contact' },
        { label: 'About', value: 'about' },
      ],
      defaultValue: 'generic',
      admin: { position: 'sidebar' },
    },
    // Generic / fallback content
    {
      name: 'content',
      type: 'richText',
      editor: lexicalEditor(),
    },
    // Careers-specific fields (shown only when pageType === 'careers')
    {
      name: 'careers',
      type: 'group',
      admin: {
        condition: (data) => data.pageType === 'careers',
      },
      fields: [
        {
          name: 'headerImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Header Image',
        },
        { name: 'subtitle', type: 'text' },
        {
          name: 'body',
          type: 'richText',
          editor: lexicalEditor(),
        },
        {
          name: 'lateralPartners',
          type: 'richText',
          label: 'Lateral Partners',
          editor: lexicalEditor(),
          admin: { description: 'Content for the "Lateral Partners" collapsible section.' },
        },
        {
          name: 'attorneys',
          type: 'richText',
          editor: lexicalEditor(),
          admin: { description: 'Content for the "Attorneys" collapsible section.' },
        },
        {
          name: 'legalStaff',
          type: 'richText',
          label: 'Legal Professional Staff',
          editor: lexicalEditor(),
          admin: { description: 'Content for the "Legal Professional Staff" collapsible section.' },
        },
        {
          name: 'openPositions',
          type: 'array',
          label: 'Open Positions',
          fields: [
            { name: 'position_title', type: 'text', label: 'Position Title' },
            {
              name: 'position_description',
              type: 'richText',
              label: 'Position Description',
              editor: lexicalEditor(),
            },
          ],
        },
      ],
    },
    // SEO (all pages)
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'metaTitle', type: 'text' },
        { name: 'metaDescription', type: 'textarea' },
        { name: 'ogImage', type: 'upload', relationTo: 'media' },
        { name: 'noIndex', type: 'checkbox', defaultValue: false, label: 'No Index' },
      ],
    },
  ],
}
