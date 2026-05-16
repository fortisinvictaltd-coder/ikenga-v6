import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { Resend } from 'resend';

export async function GET() {
  const subscribers = await prisma.subscriber.findMany();
  return NextResponse.json(subscribers);
}

export async function POST(request: Request) {
  const { email, subject, message, isTest } = await request.json();

  if (email && !subject) {
    // Subscription logic
    const sub = await prisma.subscriber.upsert({
      where: { email },
      update: { active: true },
      create: { email, active: true },
    });
    return NextResponse.json(sub);
  }

  // Sending logic
  const resend = new Resend(process.env.RESEND_API_KEY || 're_mock_key');
  const subscribers = isTest ? [{ email: 'onyedikajill@gmail.com' }] : await prisma.subscriber.findMany({ where: { active: true } });

  const results = [];
  for (const sub of subscribers) {
    try {
      if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== 're_mock_key') {
        await resend.emails.send({
          from: 'IKENGA <newsletter@ikenga.com>',
          to: sub.email,
          subject,
          html: `<p>${message}</p>`,
        });
      } else {
        console.log(`MOCK EMAIL to ${sub.email}: ${subject}\n${message}`);
      }
      results.push({ email: sub.email, status: 'sent' });
    } catch (e: any) {
      results.push({ email: sub.email, status: 'failed', error: e.message });
    }
  }

  return NextResponse.json({ total: subscribers.length, results });
}
