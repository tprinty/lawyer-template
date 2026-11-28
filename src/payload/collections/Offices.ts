import type { CollectionConfig } from 'payload'

export const officesCollection: CollectionConfig = {
  slug: 'offices',
  admin: { useAsTitle: 'name' },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'address', type: 'textarea' },
    { name: 'phone', type: 'text' },
    { name: 'fax', type: 'text' },
    { name: 'email', type: 'email' },
    { name: 'mapUrl', type: 'text', label: 'Google Maps URL' },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
