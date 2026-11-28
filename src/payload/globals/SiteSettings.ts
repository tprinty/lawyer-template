import type { GlobalConfig } from 'payload'

export const siteSettingsGlobal: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  fields: [
    {
      name: 'branding',
      type: 'group',
      fields: [
        { name: 'siteName', type: 'text', label: 'Site Name' },
        { name: 'tagline', type: 'text' },
        { name: 'logo', type: 'upload', relationTo: 'media' },
        { name: 'favicon', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'contact',
      type: 'group',
      fields: [
        { name: 'email', type: 'email' },
        { name: 'phone', type: 'text' },
        { name: 'address', type: 'textarea' },
      ],
    },
    {
      name: 'social',
      type: 'group',
      fields: [
        { name: 'linkedin', type: 'text', label: 'LinkedIn URL' },
        { name: 'twitter', type: 'text', label: 'Twitter/X URL' },
        { name: 'facebook', type: 'text', label: 'Facebook URL' },
      ],
    },
    {
      name: 'seoDefaults',
      type: 'group',
      label: 'SEO Defaults',
      admin: {
        description: 'Fallback values when a page has no SEO fields set.',
      },
      fields: [
        { name: 'metaTitle', type: 'text', label: 'Default Meta Title' },
        { name: 'metaDescription', type: 'textarea', label: 'Default Meta Description' },
        { name: 'ogImage', type: 'upload', relationTo: 'media', label: 'Default OG Image' },
        { name: 'twitterHandle', type: 'text', label: 'Twitter Handle (e.g. @firmname)' },
      ],
    },
    {
      name: 'analytics',
      type: 'group',
      fields: [
        { name: 'gtmId', type: 'text', label: 'Google Tag Manager ID (GTM-XXXXXX)' },
        { name: 'ga4Id', type: 'text', label: 'GA4 Measurement ID (G-XXXXXXXXXX)' },
      ],
    },
    {
      name: 'headerNav',
      type: 'array',
      label: 'Header Navigation',
      admin: {
        description: 'Custom nav links — leave empty to use the default template nav.',
      },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
        {
          name: 'openInNewTab',
          type: 'checkbox',
          defaultValue: false,
          label: 'Open in new tab',
        },
      ],
    },
  ],
}
