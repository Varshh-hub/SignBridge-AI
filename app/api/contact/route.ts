import { NextResponse } from 'next/server'

interface ContactRequestBody {
  name?: string
  email?: string
  message?: string
  hp?: string // Honeypot field for bot trapping
}

// In-memory sliding-window rate limiter
interface RateLimitRecord {
  timestamps: number[]
}

const rateLimitMap = new Map<string, RateLimitRecord>()
const WINDOW_MS = 60 * 1000 // 1 minute sliding window
const MAX_REQUESTS = 2 // Maximum 2 messages per minute per IP

function checkRateLimit(clientIp: string): { limited: boolean; retryAfterSeconds: number } {
  const now = Date.now()
  const record = rateLimitMap.get(clientIp) || { timestamps: [] }

  // Filter timestamps within current window
  const validTimestamps = record.timestamps.filter((ts) => now - ts < WINDOW_MS)

  if (validTimestamps.length >= MAX_REQUESTS) {
    const oldestTimestamp = validTimestamps[0]
    const retryAfterSeconds = Math.ceil((oldestTimestamp + WINDOW_MS - now) / 1000)
    return { limited: true, retryAfterSeconds }
  }

  validTimestamps.push(now)
  rateLimitMap.set(clientIp, { timestamps: validTimestamps })

  // Clean up stale IP records if map grows
  if (rateLimitMap.size > 1000) {
    for (const [ip, entry] of rateLimitMap.entries()) {
      const active = entry.timestamps.filter((ts) => now - ts < WINDOW_MS)
      if (active.length === 0) {
        rateLimitMap.delete(ip)
      } else {
        rateLimitMap.set(ip, { timestamps: active })
      }
    }
  }

  return { limited: false, retryAfterSeconds: 0 }
}

export async function POST(req: Request) {
  try {
    // 1. IP extraction & Rate limiting
    const clientIp =
      req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      req.headers.get('x-real-ip') ||
      req.headers.get('cf-connecting-ip') ||
      '127.0.0.1'

    const { limited, retryAfterSeconds } = checkRateLimit(clientIp)
    if (limited) {
      return NextResponse.json(
        {
          error: `Please wait ${retryAfterSeconds} second${retryAfterSeconds !== 1 ? 's' : ''} before sending another message.`,
        },
        {
          status: 429,
          headers: {
            'Retry-After': String(retryAfterSeconds),
          },
        }
      )
    }

    const body: ContactRequestBody = await req.json()
    const { name, email, message, hp } = body

    // 2. Honeypot check (bot protection: bots fill hidden fields, humans do not)
    if (hp && hp.trim().length > 0) {
      return NextResponse.json({
        success: true,
        message: 'Message sent successfully!',
      })
    }

    // 3. Validate required fields (Name, Email, Message)
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      )
    }

    // 4. Validate email syntax
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      )
    }

    // 5. Load credentials strictly from environment variables
    const apiKey = process.env.RESEND_API_KEY
    const fromEmail = process.env.RESEND_FROM_EMAIL
    const toEmail = process.env.RESEND_TO_EMAIL

    if (!apiKey) {
      console.error('Missing RESEND_API_KEY in environment variables')
      return NextResponse.json(
        { error: 'Email service is not configured (missing API key).' },
        { status: 500 }
      )
    }

    if (!fromEmail || !toEmail) {
      console.error('Missing RESEND_FROM_EMAIL or RESEND_TO_EMAIL in environment variables')
      return NextResponse.json(
        { error: 'Email service is not configured (missing sender or recipient email).' },
        { status: 500 }
      )
    }

    const senderName = name.trim()
    const senderEmail = email.trim()
    const messageContent = message.trim()
    const currentYear = new Date().getFullYear()

    // Format sender
    const formattedFrom = fromEmail.includes('<')
      ? fromEmail
      : `Varsha Portfolio <${fromEmail}>`

    // Clean, modern, minimal email template
    const htmlContent = `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Message</title>
  </head>
  <body style="margin: 0; padding: 32px 16px; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a;">
    <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 580px; background-color: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 16px rgba(0,0,0,0.04);">
      <tr>
        <td style="padding: 26px 30px; background-color: #0284c7; color: #ffffff;">
          <h1 style="margin: 0; font-size: 19px; font-weight: 700; letter-spacing: -0.01em;">New Portfolio Message</h1>
          <p style="margin: 4px 0 0 0; font-size: 13px; opacity: 0.9;">You have received a new submission from your website.</p>
        </td>
      </tr>
      <tr>
        <td style="padding: 28px 30px;">
          <div style="margin-bottom: 20px;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; margin-bottom: 4px;">Name</div>
            <div style="font-size: 16px; font-weight: 600; color: #0f172a;">${senderName}</div>
          </div>
          
          <div style="margin-bottom: 22px;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; margin-bottom: 4px;">Email</div>
            <div style="font-size: 15px; color: #0284c7; font-weight: 500;">
              <a href="mailto:${senderEmail}" style="color: #0284c7; text-decoration: none;">${senderEmail}</a>
            </div>
          </div>
          
          <div style="margin-bottom: 6px;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; margin-bottom: 6px;">Message</div>
            <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #0284c7; border-radius: 8px; padding: 16px; font-size: 14px; line-height: 1.6; color: #1e293b; white-space: pre-wrap;">${messageContent.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding: 18px 30px; background-color: #f8fafc; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; text-align: center;">
          &copy; ${currentYear} Varsha Portfolio. All rights reserved.
        </td>
      </tr>
    </table>
  </body>
</html>
    `.trim()

    const textContent = `
New Portfolio Message:

Name: ${senderName}
Email: ${senderEmail}

Message:
${messageContent}

---
© ${currentYear} Varsha Portfolio. All rights reserved.
    `.trim()

    // Send email via Resend API
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: formattedFrom,
        to: [toEmail],
        reply_to: senderEmail,
        subject: `New message from ${senderName}`,
        html: htmlContent,
        text: textContent,
      }),
    })

    const data = await resendRes.json()

    if (!resendRes.ok) {
      console.error('Resend API error:', data)
      return NextResponse.json(
        { error: data.message || 'Failed to send message.' },
        { status: resendRes.status || 500 }
      )
    }

    return NextResponse.json({
      success: true,
      id: data.id,
      message: 'Message sent successfully!',
    })
  } catch (error: unknown) {
    console.error('Contact API route error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred while processing your request.' },
      { status: 500 }
    )
  }
}
