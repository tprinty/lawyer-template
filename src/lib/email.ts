import nodemailer from 'nodemailer'

export function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? 'smtp.resend.com',
    port: parseInt(process.env.SMTP_PORT ?? '465'),
    secure: true,
    auth: {
      user: process.env.SMTP_USER ?? 'resend',
      pass: process.env.SMTP_PASS ?? '',
    },
  })
}

export async function sendContactEmail(opts: {
  name: string
  email: string
  phone?: string
  message: string
  to: string
}) {
  const domain = process.env.MAIL_DOMAIN ?? 'example.com'
  const transporter = createTransporter()

  await transporter.sendMail({
    from: `"Website Contact Form" <noreply@${domain}>`,
    to: opts.to,
    replyTo: opts.email,
    subject: `Contact Form Submission from ${opts.name}`,
    text: [
      `Name: ${opts.name}`,
      `Email: ${opts.email}`,
      `Phone: ${opts.phone || 'N/A'}`,
      '',
      'Message:',
      opts.message,
    ].join('\n'),
    html: `
      <p><strong>Name:</strong> ${opts.name}</p>
      <p><strong>Email:</strong> <a href="mailto:${opts.email}">${opts.email}</a></p>
      <p><strong>Phone:</strong> ${opts.phone || 'N/A'}</p>
      <hr>
      <p><strong>Message:</strong></p>
      <p>${opts.message.replace(/\n/g, '<br>')}</p>
    `,
  })
}
