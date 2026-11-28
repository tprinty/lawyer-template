import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Collections and globals imported after they are created
// import { officesCollection } from './src/payload/collections/Offices'
// import { admissionsCollection } from './src/payload/collections/Admissions'
// import { practicesCollection } from './src/payload/collections/Practices'
// import { attorneysCollection } from './src/payload/collections/Attorneys'
// import { postsCollection } from './src/payload/collections/Posts'
// import { pagesCollection } from './src/payload/collections/Pages'
// import { mediaCollection } from './src/payload/collections/Media'
// import { siteSettingsGlobal } from './src/payload/globals/SiteSettings'

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET ?? 'dev-secret-change-me',
  serverURL: process.env.PAYLOAD_SERVER_URL ?? 'http://localhost:3001',
  admin: {
    user: 'users',
  },
  editor: lexicalEditor(),
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL ?? 'postgresql://payload:payload@localhost:5432/payload',
    },
  }),
  collections: [
    // Uncomment as collections are created:
    // officesCollection,
    // admissionsCollection,
    // practicesCollection,
    // mediaCollection,
    // attorneysCollection,
    // postsCollection,
    // pagesCollection,
  ],
  globals: [
    // siteSettingsGlobal,
  ],
  upload: {
    limits: {
      fileSize: 10_000_000,
    },
  },
  typescript: {
    outputFile: path.resolve(__dirname, 'src/payload-types.ts'),
  },
})
