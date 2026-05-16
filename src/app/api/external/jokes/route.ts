import { NextResponse } from 'next/server';
import { mockResponse } from '@/lib/api-helpers';

export async function GET() {
  try {
    const res = await fetch('https://official-joke-api.appspot.com/random_joke');
    if (!res.ok) throw new Error('API failed');
    return NextResponse.json(await res.json());
  } catch (error) {
    return NextResponse.json(await mockResponse({ setup: 'Why did the developer go broke?', punchline: 'Because he used up all his cache.' }));
  }
}
