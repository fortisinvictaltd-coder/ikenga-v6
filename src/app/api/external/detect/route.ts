import { NextResponse } from 'next/server';
import { mockResponse } from '@/lib/api-helpers';

export async function POST(request: Request) {
  try {
    const { q } = await request.json();
    const res = await fetch('https://libretranslate.de/detect', {
      method: 'POST',
      body: JSON.stringify({ q }),
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) throw new Error('API failed');
    return NextResponse.json(await res.json());
  } catch (error) {
    return NextResponse.json(await mockResponse([{ language: 'en', confidence: 1 }]));
  }
}
