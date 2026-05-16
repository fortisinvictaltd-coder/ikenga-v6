import { NextResponse } from 'next/server';
import { mockResponse } from '@/lib/api-helpers';

export async function GET() {
  try {
    const res = await fetch('https://uselessfacts.jsph.pl/api/v2/facts/random');
    if (!res.ok) throw new Error('API failed');
    return NextResponse.json(await res.json());
  } catch (error) {
    return NextResponse.json(await mockResponse({ text: 'A "jiffy" is an actual unit of time for 1/100th of a second. (Mock)' }));
  }
}
