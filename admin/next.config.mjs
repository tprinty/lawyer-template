import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    resolveAlias: {
      '@payload-config': './payload.config.ts',
    },
  },
}

export default withPayload(nextConfig)
