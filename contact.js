import nodemailer from 'nodemailer'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { name, email, message } = req.body || {}
  if (!name || !email || !message) return res.status(400).json({ error: 'Missing fields' })

  // Configure transporter using environment variables
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  const mailOptions = {
    from: `${name} <${email}>`,
    to: process.env.CONTACT_TO || process.env.SMTP_USER,
    subject: `Website contact — ${name}`,
    text: message,
    html: `<p>${message}</p><p>From: ${name} &lt;${email}&gt;</p>`
  }

  try {
    await transporter.sendMail(mailOptions)
    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Mail error', err)
    return res.status(500).json({ error: 'Failed to send email' })
  }
}
