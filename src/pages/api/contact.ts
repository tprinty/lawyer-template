import type { APIRoute } from 'astro'
import { sendContactEmail } from '../../lib/email'
import { getSiteSettings } from '../../lib/payload'
import { clientConfig } from '../../../client.config'

export const prerender = false

export const POST: APIRoute = async ({ request }) => {
  const data = await request.formData()

  // Honeypot — bots fill this field, humans don't see it
  if (data.get('website')) {
    return new Response(JSON.stringify({ success: true }), { status: 200 })
  }

  const name = String(data.get('name') ?? '').trim()
  const email = String(data.get('email') ?? '').trim()
  const phone = String(data.get('phone') ?? '').trim()
  const message = String(data.get('message') ?? '').trim()

  if (!name || !email || !message) {
    return new Response(JSON.stringify({ error: 'Name, email, and message are required.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  // Basic email format check
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return new Response(JSON.stringify({ error: 'Please provide a valid email address.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  try {
    const settings = await getSiteSettings() as any
    const to =
      settings?.contact?.email ??
      process.env.CONTACT_EMAIL ??
      clientConfig.contactEmail

    await sendContactEmail({ name, email, phone, message, to })

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch {
    return new Response(JSON.stringify({ error: 'Failed to send message. Please try again.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
