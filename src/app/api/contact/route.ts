import { NextResponse } from 'next/server';
import { PORTFOLIO_CONTENT } from '@/data/content';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Please fill out name, email, and message.' },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    const toEmail = process.env.CONTACT_TO_EMAIL || PORTFOLIO_CONTENT.meta.email;

    if (resendKey) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: [toEmail],
          reply_to: email,
          subject: `New portfolio message from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      });

      if (!res.ok) {
        return NextResponse.json({ error: 'Email service rejected request.' }, { status: 502 });
      }

      return NextResponse.json({ ok: true, mode: 'resend', toEmail }, { status: 200 });
    }

    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: `**New Portfolio Message**\n**Name:** ${name}\n**Email:** ${email}\n**Message:**\n${message}`,
          name,
          email,
          message,
          toEmail,
        }),
      });

      if (!hookRes.ok) {
        return NextResponse.json({ error: 'Webhook delivery failed.' }, { status: 502 });
      }

      return NextResponse.json({ ok: true, mode: 'webhook', toEmail }, { status: 200 });
    }

    return NextResponse.json({ ok: true, mode: 'formsubmit', toEmail }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
