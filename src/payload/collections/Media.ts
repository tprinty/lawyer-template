import type { CollectionConfig } from 'payload'

export const mediaCollection: CollectionConfig = {
  slug: 'media',
  upload: {
    staticDir: 'public/media',
    imageSizes: [
      // Attorney directory portrait
      { name: 'card', width: 400, height: 500, position: 'centre' },
      // Attorney bio hero
      { name: 'hero', width: 1920, height: 862, position: 'centre' },
      // General thumbnail
      { name: 'thumbnail', width: 300, height: 200, position: 'centre' },
      // Blog featured image
      { name: 'feature', width: 1200, height: 630, position: 'centre' },
    ],
    adminThumbnail: 'thumbnail',
    mimeTypes: ['image/png', 'image/jpeg', 'image/gif', 'image/webp', 'image/svg+xml', 'application/pdf'],
  },
  fields: [
    { name: 'alt', type: 'text', required: true },
    { name: 'caption', type: 'text' },
  ],
}
