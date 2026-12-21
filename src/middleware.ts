import { defineMiddleware } from 'astro:middleware'
import { handleEndpoints, getPayload } from 'payload'
import config from '../payload.config'

let payloadInstance: Awaited<ReturnType<typeof getPayload>> | null = null

async function getPayloadInstance() {
  if (!payloadInstance) {
    payloadInstance = await getPayload({ config })
  }
  return payloadInstance
}

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = new URL(context.request.url)

  // Delegate /api/* requests to Payload's REST API handler
  if (pathname.startsWith('/api/')) {
    const payload = await getPayloadInstance()
    const response = await handleEndpoints({
      config,
      request: context.request,
      payloadInstanceCacheKey: 'singleton',
    })
    if (response) return response
  }

  return next()
})
